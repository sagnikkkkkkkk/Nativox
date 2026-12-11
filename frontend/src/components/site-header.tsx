"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Github, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";

const studio = "http://127.0.0.1:8080/";
const repository = "https://github.com/Atanu2k4/Nativox";
const navigation = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#workflow" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-30 border-b border-navy/10 bg-paper/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <div className="flex min-w-0 items-center gap-10 lg:gap-14">
          <Link href="/" className="group inline-flex shrink-0 items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4" aria-label="NatiVox home">
            <span className="font-display text-[1.35rem] tracking-[-0.04em] text-ink">Nati<span className="text-accent">Vox</span></span>
          </Link>
          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
            {navigation.map((item) => (
              <Link key={item.label} href={item.href} className="relative py-2 text-[0.9rem] font-medium text-ink-soft transition-colors duration-150 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-150 hover:text-navy hover:after:scale-x-100 focus-visible:outline-none focus-visible:text-navy focus-visible:after:scale-x-100">{item.label}</Link>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-6 md:flex">
          <Link href={repository} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-sm text-[0.9rem] font-medium text-ink-soft transition-colors hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent" aria-label="GitHub repository (opens in a new tab)"><Github className="h-4 w-4" aria-hidden="true" /> GitHub</Link>
          <Button asChild className="group"><Link href={studio}>Open studio <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" /></Link></Button>
        </div>

        <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-navy/15 bg-paper text-navy transition-colors hover:bg-panel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:hidden" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      <nav id="mobile-navigation" hidden={!menuOpen} className="absolute inset-x-4 top-[calc(100%+0.5rem)] rounded-2xl border border-navy/10 bg-paper p-3 shadow-float sm:inset-x-8 md:hidden" aria-label="Mobile navigation">
        {navigation.map((item) => (
          <Link key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className="block rounded-lg px-4 py-3 text-sm font-medium text-navy hover:bg-panel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">{item.label}</Link>
        ))}
        <Link href={repository} target="_blank" rel="noopener noreferrer" className="block rounded-lg px-4 py-3 text-sm font-medium text-navy hover:bg-panel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">GitHub</Link>
        <Button asChild className="mt-2 w-full"><Link href={studio}>Open studio <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></Button>
      </nav>
    </header>
  );
}
