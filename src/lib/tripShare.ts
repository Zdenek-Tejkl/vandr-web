// Odkaz na cestu pro blízké: vandr.world/c/<kód>. Čistá logika bez závislostí. Test: npm test
// Stejný tvar kódu má databáze (vandr.trip_share_links): 10 malých znaků bez zaměnitelných (0 o 1 i l u).

/** Kód odkazu v jednotném tvaru (malá písmena, bez pomlček). null = tohle kód není. */
export function normalizeShareCode(raw: string): string | null {
  const c = raw.toLowerCase().replace(/[^a-z0-9]/g, "");
  return /^[abcdefghjkmnpqrstvwxyz23456789]{10}$/.test(c) ? c : null;
}

/** Kód z adresy. Useknutý odkaz (rozbité %) není chyba serveru, jen to není kód. */
export function shareCodeFromPath(raw: string): string | null {
  try {
    return normalizeShareCode(decodeURIComponent(raw));
  } catch {
    return null;
  }
}

/**
 * Adresa fotky pro web. Cizí https adresa projde beze změny, `demo/<název>.jpg` (ukázkové účty) leží
 * na webu v public/demo, ostatní ve veřejném bucketu vandr-post-media.
 */
export function photoUrl(base: string, path: string): string | null {
  if (/^https:\/\//.test(path)) return path;
  if (/^demo\/[a-z0-9-]+\.jpg$/.test(path)) return `/${path}`;
  if (!/^[A-Za-z0-9/_.-]+$/.test(path) || path.includes("..")) return null;
  return `${base.replace(/\/$/, "")}/storage/v1/object/public/vandr-post-media/${path}`;
}

/** 1 fotka, 2 fotky, 5 fotek. */
export function photoCount(n: number): string {
  return `${n} ${n === 1 ? "fotka" : n >= 2 && n <= 4 ? "fotky" : "fotek"}`;
}
