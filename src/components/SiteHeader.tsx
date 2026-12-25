"use client";

import Link from "next/link";
import { useRef } from "react";
import { Logo } from "./Brand";
import { DownloadButton } from "./Download";

const links = [
  { href: "/#co-umi", label: "Co umí" },
  { href: "/zeme", label: "Země" },
  { href: "/mapa-navstivenych-zemi", label: "Moje mapa" },
];

// Horní lišta. Na mobilu jsou odkazy v <details> (funguje i bez skriptu, se skriptem se po kliknutí zavře).
export function SiteHeader() {
  const menu = useRef<HTMLDetailsElement>(null);
  const items = links.map((l) => (
    <li key={l.href}>
      <Link href={l.href} prefetch={false} onClick={() => menu.current?.removeAttribute("open")}>
        {l.label}
      </Link>
    </li>
  ));
  return (
    <header className="top site-top">
      <div className="wrap top-in">
        <Link href="/" className="top-logo" aria-label="Vandr, úvodní stránka" prefetch={false}>
          <Logo id="cat-top" />
        </Link>
        <nav className="site-nav" aria-label="Hlavní">
          <ul>{items}</ul>
        </nav>
        <div className="site-actions">
          <DownloadButton place="top" />
          <details className="site-menu" ref={menu}>
            <summary aria-label="Menu">
              <span aria-hidden="true" />
            </summary>
            <nav aria-label="Hlavní">
              <ul>{items}</ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
