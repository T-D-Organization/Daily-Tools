"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

const STORAGE_KEY = "dailytools:favorites";

export function FavoriteButton({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const [favorite, setFavorite] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]") as string[];
      setFavorite(saved.includes(slug));
    } catch {
      setFavorite(false);
    }
    setReady(true);
  }, [slug]);

  function toggle() {
    const saved = (() => {
      try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]") as string[]; }
      catch { return []; }
    })();
    const next = saved.includes(slug) ? saved.filter((item) => item !== slug) : [...saved, slug];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setFavorite(next.includes(slug));
    window.dispatchEvent(new CustomEvent("dailytools:favorites-updated"));
  }

  return (
    <button
      type="button"
      className={`icon-button ${compact ? "icon-button-small" : ""} ${favorite ? "favorite-active" : ""}`}
      onClick={toggle}
      disabled={!ready}
      aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
      title={favorite ? "Remove from favorites" : "Add to favorites"}
    >
      <Heart size={compact ? 15 : 17} fill={favorite ? "currentColor" : "none"} />
    </button>
  );
}
