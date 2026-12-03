import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ToolWorkbench } from "@/components/tool-workbench";
import { FavoriteButton } from "@/components/favorite-button";
import { ToolCard } from "@/components/tool-card";
import { categories } from "@/data/categories";
import { getToolBySlug, tools } from "@/data/tools";

export function generateStaticParams() { return tools.map((tool) => ({ slug: tool.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  return { title: tool?.name || "Tool", description: tool?.description };
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();
  const category = categories.find((item) => item.id === tool.category)!;
  const Icon = tool.icon;
  const related = tools.filter((item) => item.category === tool.category && item.slug !== tool.slug).slice(0, 3);
  return <section className="page-section tool-detail-page">
    <div className="breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/tools">All tools</Link><span>/</span><Link href={`/categories/${category.id}`}>{category.name}</Link><span>/</span><span>{tool.name}</span></div>
    <div className="tool-detail-heading">
      <span className="tool-detail-icon"><Icon size={27} /></span>
      <div><span className="section-kicker">{category.name.toUpperCase()}</span><h1>{tool.name}</h1><p>{tool.description}</p></div>
      <FavoriteButton slug={tool.slug} />
    </div>
    <ToolWorkbench slug={tool.slug} />
    {related.length > 0 && <div className="related-section"><div className="section-heading"><div><span className="section-kicker">KEEP EXPLORING</span><h2>Related tools</h2></div><Link href={`/categories/${category.id}`} className="text-link">View category <ArrowRight size={15} /></Link></div><div className="tool-grid">{related.map((item) => <ToolCard key={item.id} tool={item} />)}</div></div>}
  </section>;
}
