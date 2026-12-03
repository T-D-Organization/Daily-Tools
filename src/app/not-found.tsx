import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";
export default function NotFound() {
  return <section className="empty-state not-found"><span className="empty-icon"><SearchX size={28} /></span><span className="section-kicker">404 · NOT FOUND</span><h1>That page isn&apos;t here.</h1><p>The link may be outdated, or the page may have moved.</p><Link href="/tools" className="button-primary"><ArrowLeft size={16} /> Browse all tools</Link></section>;
}
