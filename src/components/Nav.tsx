"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// 7 items or fewer, named by task (BDS Header rule). Search lives in the header tools.
const links = [
  ["/map", "Map"],
  ["/schemes", "Schemes"],
  ["/calls", "Calls"],
  ["/check", "Check"],
  ["/students", "Students"],
  ["/updates", "Updates"],
  ["/about", "About"],
] as const;

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]); // close the phone menu after moving to a page
  return (
    <>
      <header className="bds-header">
        <div className="bds-header-in bds-container">
          <Link href="/" className="bds-brand">
            <span className="bds-brand-text">
              <b>SiliconSetu</b>
              <span>Independent navigator for India&apos;s chip ecosystem</span>
            </span>
          </Link>
          <div className="bds-header-tools">
            {path !== "/search" && (
              <form action="/search" method="get" role="search" className="hidden md:flex">
                <label htmlFor="header-q" className="bds-sr">Search SiliconSetu</label>
                <div className="bds-search">
                  <input id="header-q" name="q" type="search" className="bds-input" style={{ width: 220 }} />
                  <button type="submit" className="bds-btn">Search</button>
                </div>
              </form>
            )}
            <Link href="/search" className="bds-tool inline-flex items-center md:hidden" aria-label="Search">Search</Link>
            <button
              type="button"
              className="bds-tool bds-menu-btn md:!hidden"
              aria-expanded={open}
              aria-controls="main-nav"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>
      {/* Wide screens: one row of links. Phones: hidden behind the Menu button and listed one per line, never scrolled sideways. */}
      <nav id="main-nav" className="bds-nav" data-open={open} aria-label="Main">
        <div className="bds-container bds-nav-list">
          {links.map(([href, label]) => {
            const active = path === href || path.startsWith(`${href}/`);
            return (
              <Link key={href} href={href} aria-current={active ? "page" : undefined}>
                {label}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
