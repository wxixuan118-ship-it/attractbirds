"use client";
import Link from "next/link";
import { useState } from "react";
import { SITE, URL_REGISTRY } from "../../lib/url-registry";

const nav = [
  { label: "Birds by State", href: "/birds-by-location" },
  { label: "Seasonal Birds", href: "/seasonal-birds" },
  { label: "Migration Dates", href: URL_REGISTRY.migration.hub },
  { label: "Bird Encyclopedia", href: "/birds" },
  { label: "Feeders", href: "/feeders" },
  { label: "Bird Food", href: "/bird-food" },
  { label: "Plants", href: "/plants" },
  { label: "How to Attract", href: URL_REGISTRY.howTo.hub },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <Link className="brand" href="/" onClick={() => setOpen(false)}>
        <span className="brand-mark">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C6.5 2 3 6 3 10c0 2.5 1.5 4.5 3.5 5.5L4 22l4-2 2 2 2-2 2 2 4-2-2.5-6.5C17.5 14.5 19 12.5 19 10c0-4-3.5-8-7-8z"/><circle cx="9" cy="9" r="1" fill="currentColor" stroke="none"/></svg>
        </span>
        <span>{SITE.brand}</span>
      </Link>

      <nav className="main-nav" aria-label="Primary navigation">
        {nav.map((item) => (
          <a href={item.href} className="nav-link" key={item.label}>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="header-right">
        <Link className="header-cta" href="/#planner">Plan My Yard</Link>
        <button
          className="nav-burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          type="button"
        >
          <span /><span /><span />
        </button>
      </div>

      {open && (
        <div className="mobile-menu">
          {nav.map((item) => (
            <a href={item.href} className="mobile-nav-link" key={item.label} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <Link className="header-cta mobile-cta" href="/#planner" onClick={() => setOpen(false)}>
            Plan My Yard →
          </Link>
        </div>
      )}
    </header>
  );
}
