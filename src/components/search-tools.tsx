"use client";

import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import Link from "next/link";
import { tools } from "@/data/tools";

export function SearchTools({ compact = false }: { compact?: boolean }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];
    return tools.filter((tool) =>
      [tool.name, tool.description, tool.category, ...tool.keywords]
        .join(" ").toLowerCase().includes(normalized)
    ).slice(0, 8);
  }, [query]);

  return (
    <div className={`search-wrap ${compact ? "search-wrap-compact" : ""}`}>
      <div className="search-box">
        <Search size={19} className="search-icon" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setQuery("");
            if (event.key === "Enter" && results[0]) window.location.href = `/tools/${results[0].slug}`;
          }}
          placeholder={`Search ${tools.length} tools...`}
          aria-label="Search tools"
        />
        {query && <button className="search-clear" onClick={() => setQuery("")} aria-label="Clear search"><X size={16} /></button>}
        <kbd>Enter</kbd>
      </div>
      {query.trim() && (
        <div className="search-results" role="listbox" aria-label="Search results">
          {results.length ? results.map((tool) => {
            const Icon = tool.icon;
            return <Link key={tool.id} href={`/tools/${tool.slug}`} onClick={() => setQuery("")} className="search-result" role="option">
              <span className="search-result-icon"><Icon size={17} /></span>
              <span><strong>{tool.name}</strong><small>{tool.category} · Phase {tool.phase}</small></span>
            </Link>;
          }) : <p className="no-results">No tools found. Try another keyword.</p>}
          <div className="search-result-footer">{results.length} matching {results.length === 1 ? "tool" : "tools"} (showing up to 8)</div>
        </div>
      )}
    </div>
  );
}
