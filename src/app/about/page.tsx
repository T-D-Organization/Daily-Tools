import type { Metadata } from "next";
import { Github, Heart, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "About DailyTools" };

export default function AboutPage() {
  return <section className="page-section prose-page">
    <div className="page-heading"><span className="section-kicker">WHY WE EXIST</span><h1>Tools should make life simpler.</h1><p>DailyTools is an open-source project built around a straightforward idea: useful everyday utilities should be easy to find, simple to use and respectful of your privacy.</p></div>
    <div className="values-grid">
      <article><ShieldCheck /><h2>Privacy first</h2><p>We prefer local browser processing and avoid collecting data that a tool does not need.</p></article>
      <article><Zap /><h2>Simple by design</h2><p>Clear interfaces, focused workflows and no unnecessary account setup.</p></article>
      <article><Heart /><h2>Free and open</h2><p>The project is intended to remain free to use, with source code available to the community.</p></article>
      <article><Sparkles /><h2>Community powered</h2><p>Bug reports, accessibility improvements, translations and new tools are welcome through the public repository.</p></article>
    </div>
    <div className="content-callout"><h2>Help improve DailyTools</h2><p>Found a bug or have an idea? Open an issue or contribute code through the public repository.</p><a className="button-primary" href={siteConfig.repository} target="_blank" rel="noopener noreferrer"><Github size={17} /> Visit GitHub</a></div>
  </section>;
}
