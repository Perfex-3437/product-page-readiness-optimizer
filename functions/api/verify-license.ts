interface Env { GUMROAD_PRODUCT_ID?: string }
type PagesContext<E> = { request: Request; env: E };
export const onRequestPost: (context: PagesContext<Env>) => Promise<Response> = async (context) => {
  try {
    const { licenseKey } = await context.request.json() as { licenseKey?: string };
    const productId = context.env.GUMROAD_PRODUCT_ID;
    if (!licenseKey || !productId) return Response.json({ active: false, error: 'License verification is not configured.' });
    const body = new URLSearchParams({ product_id: productId, license_key: String(licenseKey), increment_uses_count: 'false' });
    const response = await fetch('https://api.gumroad.com/v2/licenses/verify', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body, signal: AbortSignal.timeout(10000) });
    const data = await response.json() as { success?: boolean; purchase?: Record<string, unknown> };
    const purchase = data.purchase || {};
    const active = data.success === true && purchase.refunded !== true && purchase.chargebacked !== true && purchase.subscription_cancelled_at == null && purchase.subscription_ended_at == null && purchase.subscription_failed_at == null;
    return Response.json({ active });
  } catch { return Response.json({ active: false, error: 'License verification failed.' }); }
};
