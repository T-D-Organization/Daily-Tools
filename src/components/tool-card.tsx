import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ToolDefinition } from "@/types/tool";
import { FavoriteButton } from "@/components/favorite-button";

export function ToolCard({ tool }: { tool: ToolDefinition }) {
  const Icon = tool.icon;
  return (
    <article className="tool-card group">
      <div className="tool-card-top">
        <span className="tool-icon"><Icon size={20} strokeWidth={1.8} /></span>
        <FavoriteButton slug={tool.slug} compact />
      </div>
      <Link href={`/tools/${tool.slug}`} className="tool-card-link">
        <h3>{tool.name}<ArrowUpRight size={15} className="card-arrow" /></h3>
        <p>{tool.description}</p>
      </Link>
      <div className="tool-card-bottom">
        <span className="tool-category-label">{tool.category}</span>
        <span className="phase-label">Ready to use</span>
      </div>
    </article>
  );
}
