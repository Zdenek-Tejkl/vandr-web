# vandr-web

Web www.vandr.world. Next.js, TypeScript, nasazení na Vercelu.

**Tohle repo je veřejné.** Do kódu, commitů ani PR nepiš nic interního, žádné klíče ani osobní údaje.

## Než začneš
- Pracuj z větve `main`, z ní se web vydává. Výchozí větev repa je stará.
- Máš přístup k repu appky? Přečti si v něm `docs/KONTEXT.md`.
- Kód piš podle skillu Ponytail (`.claude/skills/ponytail/SKILL.md`): nejmenší změna, která úkol vyřeší celý.

## Spuštění a kontrola
```bash
npm ci
npm run dev        # http://localhost:3000, bez proměnných běží demo režim
npm test
npm run typecheck
npm run lint
npm run build
```

## Vydání
- Vlastní větev a PR do `main`. Vercel k PR udělá náhled.
- Sloučení do `main` je **hned živě**.
- Migrace databáze sem nepřidávej, patří do repa appky. Workflow je tady pouští na ostrou databázi i z větví `claude/**`.

## Kde co je
- `src/content/home.ts`: texty hlavní stránky
- `src/content/features.ts`: stránky funkcí, pole `answer` je krátká odpověď pro vyhledávače
- `src/lib/seo-pages.ts`: titulky a popisy, `src/app/llms.txt`: souhrn pro AI
- `src/data/guides.json`: údaje o zemích
- `src/app/zasady-ochrany-osobnich-udaju/page.tsx`: zásady soukromí, musí říkat totéž co appka
- `src/app/c`, `src/app/p`: odkaz na cestu pro blízké a pozvánka do skupiny
- `scripts/build-screens.mjs`: snímky appky z demo režimu
- `README.md` je místy starší než kód. Když se liší, platí kód.

## Jak píšeme
- Jako kámoš, který už tam byl: krátce, konkrétně, s nadhledem. Tykáme, parta je „vy“.
- Nejdřív problém, který každý zná, pak Vandr. Jedna věta, jedna myšlenka.
- Říkáme parta, cesta, hidden gems, appka, Ahoj. Neříkáme uživatelé, skryté poklady, Dobrý den.
- Žádné emoji, žádná dlouhá pomlčka, žádné „byl(a)“.
- U peněz, dokladů, zdraví a nehod nevtipkujeme.
- Tvrdíme jen to, co jde doložit: žádné počty uživatelů, „nejlepší“ ani „první“.
- U víz a bezpečnosti vždy datum a „ověř si to na stránkách MZV“.
- Obrázky: skutečné záběry z appky a skutečná místa.
