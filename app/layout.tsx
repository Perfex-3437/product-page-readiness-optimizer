import './globals.css';import type {Metadata} from 'next';
export const metadata:Metadata={title:'Readiness Optimizer',description:'Turn a public product page into a clearer, more AI-parsable shopping experience.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
