"use client";

import { useMemo, useState } from "react";
import { SearchTools } from "@/components/search-tools";
import { ToolCard } from "@/components/tool-card";
import { categories } from "@/data/categories";
import { tools } from "@/data/tools";
import type { CategoryId } from "@/types/tool";

export function ToolDirectory({ initialCategory }: { initialCategory?: CategoryId }) {
  const [category, setCategory] = useState<CategoryId | "all">(initialCategory || "all");
  const [sort, setSort] = useState("name");
  const visible = useMemo(() => {
    const list = tools.filter((tool) => category === "all" || tool.category === category);
    return [...list].sort((a, b) => sort === "reverse" ? b.name.localeCompare(a.name) : sort === "featured" ? Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || a.name.localeCompare(b.name) : a.name.localeCompare(b.name));
  }, [category, sort]);

  return <div className="directory">
    <div className="directory-search"><SearchTools /></div>
    <div className="directory-controls">
      <div className="directory-filter-row">
        <button className={`filter-chip ${category === "all" ? "active" : ""}`} onClick={() => setCategory("all")} aria-pressed={category === "all"}>All tools <span>{tools.length}</span></button>
        {categories.map((item) => <button key={item.id} className={`filter-chip ${category === item.id ? "active" : ""}`} onClick={() => setCategory(item.id)} aria-pressed={category === item.id}>{item.name.replace(" Tools", "")} <span>{tools.filter((tool) => tool.category === item.id).length}</span></button>)}
      </div>
      <label className="sort-control">Sort
        <select value={sort} onChange={(event) => setSort(event.target.value)}><option value="name">Name (A–Z)</option><option value="reverse">Name (Z–A)</option><option value="featured">Featured first</option></select>
      </label>
    </div>
    <div className="directory-summary"><strong>{visible.length} {visible.length === 1 ? "tool" : "tools"}</strong><span>{category === "all" ? "Browse the complete toolkit" : `Filtered by ${categories.find((item) => item.id === category)?.name ?? "category"}`}</span></div>
    {visible.length ? <div className="tool-grid">{visible.map((tool) => <ToolCard key={tool.id} tool={tool} />)}</div> : <div className="empty-state"><h2>No tools in this category</h2><p>Choose another category to continue browsing.</p></div>}
    <div className="directory-note">All listed tools are available. File-based tools process selected files locally in your browser; some PDF and QR features load their open-source libraries when first used.</div>
  </div>;
}
