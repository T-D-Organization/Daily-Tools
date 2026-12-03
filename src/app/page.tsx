import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { SearchTools } from "@/components/search-tools";
import { ToolCard } from "@/components/tool-card";
import { categories } from "@/data/categories";
import { tools } from "@/data/tools";

export default function HomePage() {
  const featured = tools.filter((tool) => tool.featured);
  return <>
    <section className="hero-section">
      <div className="hero-glow hero-glow-one" /><div className="hero-glow hero-glow-two" />
      <div className="hero-content">
        <div className="eyebrow"><span className="eyebrow-dot" /> YOUR EVERYDAY TOOLBOX</div>
        <h1>Less searching.<br /><span>More doing.</span></h1>
        <p className="hero-description">The little tools that make everyday work easier. Fast, free and designed to respect your privacy.</p>
        <SearchTools />
        <div className="hero-trust"><span><ShieldCheck size={15} /> Privacy-first</span><span><Zap size={15} /> Lightweight</span><span><CheckCircle2 size={15} /> Free to use</span></div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="orbit orbit-a" /><div className="orbit orbit-b" />
        <div className="hero-tile tile-main"><Sparkles size={31} /><strong>Everyday<br />made easier.</strong><span>{tools.length} useful tools</span></div>
        <div className="hero-tile tile-float tile-one"><span className="tile-symbol">⌘</span><span>Developer</span></div>
        <div className="hero-tile tile-float tile-two"><span className="tile-symbol">▧</span><span>Image tools</span></div>
        <div className="hero-tile tile-float tile-three"><span className="tile-symbol">Aa</span><span>Text tools</span></div>
      </div>
    </section>

    <section className="trust-strip">
      <div><ShieldCheck /><span><strong>Privacy by design</strong><small>Browser-first processing approach</small></span></div>
      <div><Zap /><span><strong>Quick and simple</strong><small>No unnecessary setup</small></span></div>
      <div><Sparkles /><span><strong>Always free</strong><small>Open-source project</small></span></div>
    </section>

    <section className="section-block" id="categories">
      <div className="section-heading"><div><span className="section-kicker">FIND YOUR FLOW</span><h2>Tools for every task</h2><p>Explore a collection organized around the things you do every day.</p></div><Link href="/tools" className="text-link">View all tools <ArrowRight size={16} /></Link></div>
      <div className="category-grid">
        {categories.map((category) => {
          const Icon = category.icon;
          const count = tools.filter((tool) => tool.category === category.id).length;
          return <Link href={`/categories/${category.id}`} key={category.id} className={`category-card accent-${category.accent}`}>
            <span className="category-icon"><Icon size={22} /></span><span className="category-info"><strong>{category.name}</strong><small>{category.description}</small><em>{count} tools <ArrowUpRight size={13} /></em></span>
          </Link>;
        })}
      </div>
    </section>

    <section className="section-block featured-section">
      <div className="section-heading"><div><span className="section-kicker">A GOOD PLACE TO START</span><h2>Popular picks</h2><p>Quick access to some of the most useful utilities.</p></div><Link href="/tools" className="text-link">Explore toolkit <ArrowRight size={16} /></Link></div>
      <div className="tool-grid">{featured.map((tool) => <ToolCard key={tool.id} tool={tool} />)}</div>
    </section>

    <section className="privacy-banner">
      <div className="privacy-icon"><ShieldCheck size={25} /></div><div><span className="section-kicker">YOUR FILES, YOUR DEVICE</span><h2>Privacy isn&apos;t an extra feature.</h2><p>DailyTools is designed to process files locally in your browser wherever practical. We avoid uploads and accounts unless a future feature truly requires them.</p></div><Link href="/privacy" className="text-link">Our privacy approach <ArrowRight size={16} /></Link>
    </section>
  </>;
}
