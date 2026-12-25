"use client";

import Link from "next/link";
import { useState } from "react";

// Přehled zemí s hledáním. Seznam je v HTML už ze serveru, skript jen filtruje.

export type Group = { continent: string; items: { slug: string; name: string; hint: string }[] };

const plain = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export function CountrySearch({ groups }: { groups: Group[] }) {
  const [query, setQuery] = useState("");
  const q = plain(query.trim());
  const shown = groups
    .map((g) => ({ ...g, items: g.items.filter((c) => !q || plain(c.name).includes(q)) }))
    .filter((g) => g.items.length);
  const count = shown.reduce((n, g) => n + g.items.length, 0);

  return (
    <>
      <noscript>
        <style>{".search{display:none}"}</style>
      </noscript>
      <div className="search">
        <label htmlFor="country-search">Najdi zemi</label>
        <input
          id="country-search"
          type="search"
          autoComplete="off"
          enterKeyHint="search"
          placeholder="třeba Gruzie"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <p className="sr-only" role="status">
          {q ? `Nalezeno: ${count}` : ""}
        </p>
      </div>
      {!count && <p className="pg-big">Tuhle zemi tu zatím nemáme.</p>}
      {shown.map((g) => (
        <section key={g.continent} className="continent">
          <h2 className="h-md">{g.continent}</h2>
          <ul>
            {g.items.map((c) => (
              <li key={c.slug}>
                <Link href={`/zeme/${c.slug}`} prefetch={false}>
                  <b>{c.name}</b>
                  <span>{c.hint}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
