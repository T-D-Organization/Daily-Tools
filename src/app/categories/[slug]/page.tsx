import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories } from "@/data/categories";
import { getToolsByCategory } from "@/data/tools";
import { ToolCard } from "@/components/tool-card";

export function generateStaticParams() { return categories.map((category) => ({ slug: category.id })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((item) => item.id === slug);
  return { title: category ? category.name : "Category", description: category?.description };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categories.find((item) => item.id === slug);
  if (!category) notFound();
  const Icon = category.icon;
  const items = getToolsByCategory(category.id);
  return <section className="page-section">
    <div className="breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/tools">All tools</Link><span>/</span><span>{category.name}</span></div>
    <div className="page-heading category-page-heading"><span className={`category-icon accent-${category.accent}`}><Icon size={23} /></span><span className="section-kicker">CATEGORY</span><h1>{category.name}</h1><p>{category.description}</p></div>
    <div className="directory-summary"><strong>{items.length} tools</strong><span>Listed in this category</span></div>
    <div className="tool-grid">{items.map((tool) => <ToolCard key={tool.id} tool={tool} />)}</div>
  </section>;
}
