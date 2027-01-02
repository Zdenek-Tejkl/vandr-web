// Ukázky aplikace pro web: snímky z demo režimu aplikace Vandr.world.
//
// 1. V repu aplikace: npx expo export --platform web && npx serve -s dist -l 4173
// 2. Tady: APP_URL=http://localhost:4173 npm run build:screens
//
// Výstup: public/screens/*.webp (stránka) a src/assets/screens/*.jpg (náhled odkazu).
// Anglicky: APP_LANG=en ONLY=souhrn,vydaje,nouze,report, výstup public/screens/en.
// Po změně grafiky aplikace stačí skript pustit znovu.
// Prohlížeč: CHROME_PATH, jinak Chromium z Playwrightu.
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright-core";
import sharp from "sharp";

const APP_URL = (process.env.APP_URL || "http://localhost:4173").replace(
  /\/$/,
  "",
);
const executablePath =
  process.env.CHROME_PATH ||
  ["/opt/pw-browsers/chromium"].find((p) => existsSync(p));

const EN = process.env.APP_LANG === "en";
const LOCALE = EN ? "en-US" : "cs-CZ";
const OUT = EN ? "public/screens/en" : "public/screens";
const LOGIN = EN
  ? { password: "Sign in with password", signIn: "Sign in", skip: "Skip" }
  : { password: "Přihlásit se heslem", signIn: "Přihlásit se", skip: "Přeskočit" };

// Ukázková data (názvy cest, dokladů a míst) jsou v appce jen česky, na anglickém snímku je přeložíme.
const DEMO_EN = {
  "Gruzie na jaře": "Georgia in spring",
  "Kavkaz nočními vlaky": "The Caucasus by night train",
  "Z Tbilisi do Kazbegi a pak nočním vlakem do Jerevanu. Spal jsem víc ve vlaku než v posteli.":
    "From Tbilisi to Kazbegi, then a night train to Yerevan. I slept more on the train than in a bed.",
  "Letenka Praha Tbilisi": "Flight Prague to Tbilisi",
  "Letenka tam a zpět": "Return flight",
  Pas: "Passport",
  "Cestovní pojištění": "Travel insurance",
  Pojištění: "Insurance",
  "Kaňon Martvili": "Martvili Canyon",
  "Chačapuri v Kutaisi": "Khachapuri in Kutaisi",
  Mccheta: "Mtskheta",
  "Tbilisi, staré město": "Tbilisi, old town",
};
const translateDemo = (map) => {
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const to = map[walk.currentNode.data.trim()];
    if (to) walk.currentNode.data = to;
  }
};

// Posune obrazovku tak, aby byl text kousek pod horním okrajem.
const scrollTo = (text, offset = 130) => async (page) => {
  const el = page.getByText(text, { exact: true }).locator("visible=true").first();
  await el.evaluate((node, off) => {
    let p = node.parentElement;
    while (p && !(p.scrollHeight > p.clientHeight + 20 && /auto|scroll/.test(getComputedStyle(p).overflowY)))
      p = p.parentElement;
    if (p) p.scrollTop += node.getBoundingClientRect().top - off;
  }, offset);
};

// Název souboru, cesta v aplikaci, kolik počkat na obrázky a co před snímkem udělat.
const SCREENS = [
  { name: "chaty", path: "/" },
  { name: "skupina", path: "/live/lt-albanie" },
  { name: "fotky", path: "/live/lt-albanie?tab=photos", wait: 12000 },
  { name: "kontrola", path: "/live/edit/lt-tatry" },
  { name: "report", path: "/trip/t-kavkaz" },
  { name: "planovac", path: "/planner", wait: 6000 },
  { name: "plan", path: "/plan/plan-gruzie" },
  { name: "gem", path: "/post/p-02" },
  { name: "mapa", path: "/gems-map", wait: 7000 },
  { name: "profil", path: "/profile", wait: 6000 },
  { name: "statistiky", path: "/profile", wait: 6000, action: (page) => page.mouse.wheel(0, 620) },
  { name: "odznaky", path: "/badges" },
  { name: "rok", path: "/year" },
  { name: "trezor", path: "/vault" },
  // Skupina cesty ve fázi plánování (demo-planning-trip).
  {
    name: "nouze",
    path: "/vault/trip/demo-planning-trip",
    action: (page) => page.getByRole("switch").first().click(),
  },
  { name: "hlasovani", path: "/live/demo-planning-trip?tab=chat" },
  { name: "souhrn", path: "/live/demo-planning-trip?tab=plan" },
  { name: "zeme", path: "/live/demo-planning-trip?tab=plan", action: scrollTo("Dobré vědět") },
  { name: "vydaje", path: "/live/demo-planning-trip?tab=expenses" },
  {
    name: "rozvrh",
    path: "/live/demo-planning-trip?tab=plan",
    action: async (page) => {
      const b = page.getByText("Navrhnout rozvrh").locator("visible=true").first();
      await b.scrollIntoViewIfNeeded();
      await b.click();
    },
  },
];

// ONLY=fotky,mapa přegeneruje jen vybrané obrazovky.
const only = process.env.ONLY?.split(",");

// Vzdálené fotky ukázkových dat se nemusí načíst: místo nich jdou místní z public/demo, pořád jiné.
const LOCAL_PHOTOS = [
  "ksamil", "berat", "theth", "kotor", "perast", "ohrid", "durmitor", "mostar", "plitvice",
  "vintgar", "meteora", "vernazza", "benagil", "sintra", "douro", "verdon", "picos", "tatry",
  "boubin", "adrspach", "pravcicka", "transfagarasan", "mestia", "gergeti",
];
const REMOTE_PHOTOS = /^https:\/\/(upload\.wikimedia\.org|commons\.wikimedia\.org|images\.unsplash\.com)\//;
const served = new Map();

const browser = await chromium.launch(executablePath ? { executablePath } : {});
const ctx = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  locale: LOCALE,
  // S povolenou polohou je skupina cesty bez nabídky záznamu trasy.
  geolocation: { latitude: 39.8756, longitude: 20.0053 },
  permissions: ["geolocation"],
});
await ctx.route(REMOTE_PHOTOS, (route) => {
  const url = route.request().url();
  if (!served.has(url)) served.set(url, LOCAL_PHOTOS[served.size % LOCAL_PHOTOS.length]);
  return route.fulfill({ path: `public/demo/${served.get(url)}.jpg`, contentType: "image/jpeg" });
});
const page = await ctx.newPage();

// Demo režim: přihlášení heslem, jakýmkoli e-mailem.
await page.goto(APP_URL + "/");
await page.getByText(LOGIN.signIn, { exact: true }).first().click();
await page.getByText(LOGIN.password).first().click();
await page.waitForTimeout(700);
await page.locator("input").nth(0).fill("eliska@example.com");
await page.locator("input").nth(1).fill("heslo12345");
await page.getByText(LOGIN.signIn, { exact: true }).last().click();
await page.waitForTimeout(3500);
// Průvodce po aplikaci by překryl první obrazovky.
await page.getByText(LOGIN.skip).first().click({ timeout: 4000 }).catch(() => {});

await mkdir(OUT, { recursive: true });
await mkdir("src/assets/screens", { recursive: true });
for (const s of SCREENS.filter((x) => !only || only.includes(x.name))) {
  await page.goto(APP_URL + s.path);
  await page.waitForTimeout(s.wait ?? 4000);
  if (s.action) {
    await s.action(page);
    await page.waitForTimeout(2000);
  }
  if (EN) await page.evaluate(translateDemo, DEMO_EN);
  const png = await page.screenshot();
  await sharp(png)
    .webp({ quality: 82 })
    .toFile(`${OUT}/${s.name}.webp`);
  // Náhled odkazu je jen český.
  if (!EN) await sharp(png)
    .resize(390)
    .jpeg({ quality: 80 })
    .toFile(`src/assets/screens/${s.name}.jpg`);
  console.log("ok", s.name);
}
await browser.close();
