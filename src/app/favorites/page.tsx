"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Heart, Star } from "lucide-react";
import { tools } from "@/data/tools";
import { ToolCard } from "@/components/tool-card";

export default function FavoritesPage() {
  const [slugs, setSlugs] = useState<string[]>([]);
  useEffect(() => {
    const load = () => {
      try { setSlugs(JSON.parse(localStorage.getItem("dailytools:favorites") || "[]")); }
      catch { setSlugs([]); }
    };
    load();
    window.addEventListener("dailytools:favorites-updated", load);
    window.addEventListener("storage", load);
    return () => { window.removeEventListener("dailytools:favorites-updated", load); window.removeEventListener("storage", load); };
  }, []);
  const favorites = tools.filter((tool) => slugs.includes(tool.slug));
  return <section className="page-section">
    <div className="page-heading"><span className="section-kicker">YOUR PERSONAL TOOLBOX</span><h1>Favorites</h1><p>Keep your go-to tools close at hand. Favorites are saved only in this browser.</p></div>
    {favorites.length ? <div className="tool-grid">{favorites.map((tool) => <ToolCard key={tool.id} tool={tool} />)}</div> : <div className="empty-state"><span className="empty-icon"><Heart size={25} /></span><h2>No favorites yet</h2><p>Use the heart icon on any tool card to save it here.</p><Link href="/tools" className="button-primary"><Star size={16} /> Explore tools</Link></div>}
  </section>;
}
