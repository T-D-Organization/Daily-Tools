"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, Github, Heart } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { SearchTools } from "@/components/search-tools";
import { siteConfig } from "@/config/site";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="DailyTools home">
          <span className="brand-mark"><Image src="/dailytools-logo.png" alt="" width={38} height={38} priority /></span>
          <span>daily<span>tools</span><i>.</i></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/tools">All tools</Link>
          <Link href="/#categories">Categories</Link>
          <Link href="/favorites">Favorites</Link>
          <Link href="/about">About</Link>
        </nav>
        <div className="header-actions">
          <div className="header-search"><SearchTools compact /></div>
          <ThemeToggle />
          <a className="github-link" href={siteConfig.repository} target="_blank" rel="noopener noreferrer" aria-label="GitHub repository"><Github size={19} /></a>
          <button className="icon-button mobile-menu-button" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation">{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && <div className="mobile-nav" id="mobile-navigation">
        <Link href="/tools" onClick={() => setOpen(false)}>All tools</Link>
        <Link href="/#categories" onClick={() => setOpen(false)}>Categories</Link>
        <Link href="/favorites" onClick={() => setOpen(false)}><Heart size={16} /> Favorites</Link>
        <Link href="/about" onClick={() => setOpen(false)}>About</Link><a href={siteConfig.repository} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}><Github size={16} /> GitHub</a>
      </div>}
    </header>
  );
}
