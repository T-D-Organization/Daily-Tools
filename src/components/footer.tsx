import Link from "next/link";
import { Heart, ShieldCheck, Wrench } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link href="/" className="brand"><span className="brand-mark"><Wrench size={18} /></span><span>daily<span>tools</span><i>.</i></span></Link>
          <p>Useful tools for everyday work.<br />Free, simple and privacy-first.</p>
        </div>
        <div className="footer-column"><strong>Explore</strong><Link href="/tools">All tools</Link><Link href="/#categories">Categories</Link><Link href="/favorites">Favorites</Link></div>
        <div className="footer-column"><strong>Project</strong><Link href="/about">About DailyTools</Link><a href={siteConfig.repository} target="_blank" rel="noopener noreferrer">GitHub repository</a><Link href="/privacy">Privacy</Link></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} DailyTools. Open source under MIT.</span><span className="footer-note"><ShieldCheck size={14} /> Built with privacy in mind <Heart size={13} /></span></div>
    </footer>
  );
}
