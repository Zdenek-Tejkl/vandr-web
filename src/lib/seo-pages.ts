import type { Guide } from "./guides";

// Titulky, popisy a krátké odpovědi pro podstránky. Bez běhových importů, čte to i test.

export const MAP_PATH = "/mapa-navstivenych-zemi";
/** Kdy se naposledy měnily texty podstránek (sitemap). */
export const CONTENT_DATE = "2026-12-25";

export const monthNames = [
  "leden", "únor", "březen", "duben", "květen", "červen",
  "červenec", "srpen", "září", "říjen", "listopad", "prosinec",
];

export const continents = ["Evropa", "Asie", "Afrika", "Severní Amerika", "Jižní Amerika", "Oceánie"];

export const year = (g: Guide) => g.currency.rate_date.slice(0, 4);

export function czDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d}. ${m}. ${y}`;
}

/** Kolik jednotek měny je za 100 Kč. */
export function per100(g: Guide) {
  const v = 100 / g.currency.rate_czk;
  return new Intl.NumberFormat("cs-CZ", { maximumFractionDigits: v < 10 ? 2 : v < 100 ? 1 : 0 }).format(v);
}

/** Jedna užitečná věc do přehledu: vízum a měna. */
export function hint(g: Guide) {
  const t = g.visa_cz.text;
  const visa = g.visa_cz.required
    ? "vízum nutné"
    : /^Člen (EU|Schengenu)/.test(t)
      ? "stačí občanka"
      : /\b(e?TA|ETA|ESTA|NZeTA)\b|ETA-IL|registrac|povolení|formulář|prohlášení|příjezdovou kartu|Arrival Card|taxu/.test(t)
        ? "bez víza, něco se vyřizuje předem"
        : "bez víza";
  const name = g.currency.name;
  const money = name.endsWith("koruna") ? name : name.split(" ").pop();
  return `${visa}, ${money}`;
}

/** Měsíce (0 až 11) jako čitelný výčet se souvislými úseky, i přes přelom roku. */
export function monthList(months: number[]) {
  if (months.length === 12) return "celý rok";
  const set = new Set(months);
  const parts: string[] = [];
  // Úsek začíná tam, kde předchozí měsíc chybí.
  for (const start of [...set].sort((a, b) => a - b)) {
    if (set.has((start + 11) % 12)) continue;
    let len = 1;
    while (set.has((start + len) % 12)) len++;
    const end = (start + len - 1) % 12;
    if (len === 1) parts.push(monthNames[start]);
    else if (len === 2) parts.push(monthNames[start], monthNames[end]);
    else parts.push(`${monthNames[start]} až ${monthNames[end]}`);
  }
  return parts.length > 1 ? `${parts.slice(0, -1).join(", ")} a ${parts[parts.length - 1]}` : (parts[0] ?? "");
}

/** Kdy jet: max 18 až 30 °C a nejvýš 9 deštivých dnů, jinak tři nejpříjemnější měsíce. */
export function bestMonths(g: Guide): { months: number[]; ideal: boolean } {
  const all = g.climate_m.map(([max, , rain], i) => ({ i, max, rain }));
  const good = all.filter((m) => m.max >= 18 && m.max <= 30 && m.rain <= 9);
  if (good.length) return { months: good.map((m) => m.i), ideal: true };
  const penalty = (m: { max: number; rain: number }) => m.rain + 2 * Math.max(0, 18 - m.max, m.max - 30);
  const best = [...all].sort((a, b) => penalty(a) - penalty(b)).slice(0, 3);
  return { months: best.map((m) => m.i).sort((a, b) => a - b), ideal: false };
}

export function guideTitle(g: Guide) {
  const y = year(g);
  const options = [
    `${g.name}: víza, měna, počasí a bezpečnost ${y} | Vandr`,
    `${g.name}: víza, měna a počasí ${y} | Vandr`,
    `${g.name}: víza, měna a počasí ${y}`,
  ];
  return options.find((t) => t.length <= 60) ?? options[options.length - 1];
}

export function guideDescription(g: Guide) {
  const visa = g.visa_cz.required ? "Vízum je nutné" : "Bez víza";
  const options = [
    `${g.name}: ${visa.toLowerCase()}, ${g.currency.name} a kurz, počasí po měsících, doklady, bezpečnost a na co si dát pozor. Stručně a česky.`,
    `${g.name}: vízum, měna a kurz, počasí po měsících, doklady, bezpečnost a na co si dát pozor.`,
  ];
  return options.find((t) => t.length <= 160) ?? options[1];
}

export const guidesIndexSeo = {
  title: "Víza, měna a počasí podle zemí | Vandr",
  description: "Kam jedeš? Víza, měna, počasí po měsících, bezpečnost a na co si dát pozor v 80 zemích. Stručně, česky a zdarma.",
};

export const mapSeo = {
  title: "Mapa navštívených zemí zdarma, bez registrace | Vandr",
  description:
    "Ťukni na země, kde už máš zářez, a uvidíš, kolik světa máš za sebou. Mapa navštívených zemí zdarma a bez registrace.",
};

export const mapFaq = [
  { q: "Kolik je na světě zemí?", a: "Počítáme 195 států: 193 členů OSN plus Vatikán a Palestina." },
  { q: "Kam se můj výběr ukládá?", a: "Jen do tvého prohlížeče. Nikam se neposílá a účet k tomu nepotřebuješ." },
  { q: "Počítají se i území?", a: "Do počtu navštívených ano, do procent světa ne. Procenta se počítají jen z uvedených 195 států." },
  { q: "Jak to udělá appka sama?", a: "Vandr projde galerii v telefonu a země pozná podle polohy fotek. Nemusíš nic naklikávat." },
];
