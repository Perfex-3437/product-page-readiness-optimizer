import { auditHtml } from '../../lib/audit';

interface Env { }
type PagesContext<E> = { request: Request; env: E };
const throttle = new Map<string, { at: number; count: number }>();

function isPrivateHost(hostname: string) {
  const host = hostname.toLowerCase();
  return host === 'localhost' || host === 'metadata.google.internal' || host.endsWith('.local') || host.endsWith('.internal') || host === '::1' || host === '127.0.0.1' || host === '0.0.0.0' || host.startsWith('10.') || host.startsWith('192.168.') || host.startsWith('169.254.') || /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) || host.startsWith('fc') || host.startsWith('fd') || host.startsWith('fe80:');
}

async function fetchPublicHtml(raw: string) {
  let current = new URL(raw);
  for (let hop = 0; hop < 4; hop++) {
    if (!['http:', 'https:'].includes(current.protocol) || current.username || current.password || isPrivateHost(current.hostname)) throw new Error('Only public HTTP and HTTPS URLs are allowed.');
    const response = await fetch(current, { redirect: 'manual', signal: AbortSignal.timeout(12000), headers: { 'user-agent': 'ReadinessOptimizer/1.0' } });
    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get('location');
      if (!location) throw new Error('The page returned an invalid redirect.');
      current = new URL(location, current);
      continue;
    }
    if (!response.ok) throw new Error(`The page returned HTTP ${response.status}.`);
    const type = response.headers.get('content-type') || '';
    if (!/text\/html|application\/xhtml|text\/plain/i.test(type)) throw new Error('The response is not HTML or text.');
    const length = Number(response.headers.get('content-length') || 0);
    if (length > 1_500_000) throw new Error('The page is larger than the 1.5MB limit.');
    const html = await response.text();
    if (html.length > 1_500_000) throw new Error('The page is larger than the 1.5MB limit.');
    return { html, url: current.href };
  }
  throw new Error('Too many redirects.');
}

export const onRequestPost: (context: PagesContext<Env>) => Promise<Response> = async (context) => {
  try {
    const ip = context.request.headers.get('CF-Connecting-IP') || context.request.headers.get('x-forwarded-for') || 'unknown';
    const now = Date.now();
    const old = throttle.get(ip);
    if (old && now - old.at < 60_000 && old.count >= 10) return Response.json({ error: 'Rate limit reached. Try again in a minute.' }, { status: 429 });
    throttle.set(ip, old && now - old.at < 60_000 ? { at: old.at, count: old.count + 1 } : { at: now, count: 1 });
    const body = await context.request.json() as { url?: string; html?: string; category?: string };
    const category = ['apparel', 'electronics', 'skincare'].includes(body.category || '') ? body.category as 'apparel' | 'electronics' | 'skincare' : 'apparel';
    let html = String(body.html || ''); let url = ''; let source: 'url' | 'pasted' = 'pasted';
    if (body.url) { const fetched = await fetchPublicHtml(String(body.url)); html = fetched.html; url = fetched.url; source = 'url'; }
    if (!html.trim()) return Response.json({ error: 'Provide a product URL or paste product HTML/text.' }, { status: 400 });
    return Response.json(auditHtml(html, category, url, source));
  } catch (error) { return Response.json({ error: error instanceof Error ? error.message : 'Audit failed.' }, { status: 400 }); }
};
