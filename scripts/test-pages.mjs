// Test obsahu podstránek (src/content, src/data/guides.json, src/lib/seo-pages.ts). Spuštění: npm test
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

import { countryTo } from "../src/content/country-to.ts";
import { features } from "../src/content/features.ts";
import {
  bestMonths,
  guideDescription,
  guidesIndexSeo,
  guideTitle,
  MAP_PATH,
  mapSeo,
  monthList,
} from "../src/lib/seo-pages.ts";

const root = new URL("../", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");
const guides = JSON.parse(read("src/data/guides.json")).filter((g) => g.code !== "UA");

test("slugy jsou unikátní", () => {
  for (const list of [features, guides]) {
    const slugs = list.map((x) => x.slug);
    assert.equal(new Set(slugs).size, slugs.length);
  }
});

test("související stránky existují", () => {
  const known = new Set([...features.map((f) => f.slug), MAP_PATH.slice(1)]);
  for (const f of features) for (const r of f.related) assert.ok(known.has(r), `${f.slug}: ${r}`);
});

test("v obsahu není dlouhá pomlčka ani emoji", () => {
  const files = [...readdirSync(new URL("src/content/", root)).map((f) => `src/content/${f}`), "src/data/guides.json"];
  for (const file of files) {
    const text = read(file);
    assert.ok(!text.includes("\u2014"), `${file}: dlouhá pomlčka`);
    assert.doesNotMatch(text, /\p{Emoji_Presentation}|\uFE0F/u, `${file}: emoji`);
  }
});

test("titulky a popisy mají rozumnou délku", () => {
  for (const f of features) {
    assert.ok(f.description.length >= 70 && f.description.length <= 165, `${f.slug}: popis ${f.description.length}`);
  }
  const pages = [
    ...features,
    guidesIndexSeo,
    mapSeo,
    ...guides.map((g) => ({ title: guideTitle(g), description: guideDescription(g) })),
  ];
  for (const p of pages) {
    assert.ok(p.title.length <= 65, `${p.title}: ${p.title.length}`);
    assert.ok(p.description.length >= 70 && p.description.length <= 165, `${p.title}: popis ${p.description.length}`);
  }
});

test("krátká odpověď: otázka a nejvýš 170 znaků", () => {
  for (const f of features) {
    assert.ok(f.answer.q.endsWith("?"), f.slug);
    assert.ok(f.answer.a.length >= 80 && f.answer.a.length <= 170, `${f.slug}: ${f.answer.a.length}`);
  }
});

test("každá země má tvar s předložkou", () => {
  assert.deepEqual(Object.keys(countryTo).sort(), guides.map((g) => g.slug).sort());
  for (const [slug, to] of Object.entries(countryTo)) assert.match(to, /^(do|na) \p{Lu}/u, slug);
});

test("obrazovky existují", () => {
  const screens = features.flatMap((f) => [f.screen, ...(f.second ? [f.second.screen] : [])]);
  for (const s of screens) assert.ok(existsSync(new URL(`public/screens/${s}.webp`, root)), s);
});

test("kdy jet: každá země dostane měsíce", () => {
  for (const g of guides) {
    assert.equal(g.climate_m.length, 12, g.slug);
    assert.ok(bestMonths(g).months.length > 0, g.slug);
  }
  assert.equal(monthList([0, 1, 11]), "prosinec až únor");
  assert.equal(monthList([3, 4, 8]), "duben, květen a září");
});
