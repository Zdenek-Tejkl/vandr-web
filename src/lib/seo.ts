import type { Metadata } from "next";
import { googlePlayDefault, site, stores } from "./config";
import { home } from "@/content/home";
import { copy } from "./copy";

// Metadata stránek a strukturovaná data na jednom místě.

type PageSeo = {
  title: string;
  description?: string;
  /** Cesta stránky ("/", "/smazani-uctu"). Bez ní stránka nemá kanonickou adresu ani og:url. */
  path?: string;
  /** false = stránka do vyhledávače nepatří (pozvánky, odhlášení, administrace). */
  index?: boolean;
  /**
   * og:url u stránky mimo vyhledávač, která se ale posílá odkazem (pozvánka). Kanonickou adresu
   * tím nedostane. WhatsApp bere og:url jako jednu z povinných značek náhledu odkazu.
   */
  sharePath?: string;
};

/** Popis obrázku náhledu odkazu (src/app/opengraph-image.tsx). */
export const ogImageAlt = "Vandr: skupina cesty, report a globus navštívených zemí";

// Obrázek náhledu 1200 × 630 pro všechny stránky (generuje ho /opengraph-image).
const ogImage = { url: "/opengraph-image", width: 1200, height: 630, type: "image/png", alt: ogImageAlt };

/**
 * Titulek, popis, kanonická adresa a náhled odkazu jedné stránky.
 *
 * Proč pomocná funkce: Next vnořené objekty metadat (openGraph, twitter, alternates) nedědí
 * po částech, ale celé. Stránka, která nastaví jen openGraph.title, tím zahodí typ, jazyk,
 * název webu i OBRÁZEK náhledu z layoutu: pozvánka /p/<kód> se tak ve WhatsAppu a Messengeru
 * posílala bez obrázku, přitom právě tudy přichází. A stránka, která nenastaví nic, zdědí
 * všechno včetně kanonické adresy a og:url úvodní stránky: zásady a smazání účtu se pak hlásily
 * jako kopie úvodu. Proto tady každá stránka dostane celou sadu.
 */
export function pageMetadata({ title, description, path, index = true, sharePath }: PageSeo): Metadata {
  const text = description ? { description } : {};
  // Kanonickou adresu má jen stránka, která do vyhledávače patří.
  const canonical = index && path ? path : null;
  const ogUrl = canonical ?? sharePath ?? null;
  return {
    title,
    ...text,
    ...(canonical ? { alternates: { canonical } } : {}),
    ...(index ? {} : { robots: { index: false, follow: false } }),
    openGraph: {
      type: "website",
      locale: "cs_CZ",
      siteName: site.name,
      title,
      ...text,
      ...(ogUrl ? { url: ogUrl } : {}),
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title, ...text, images: [ogImage] },
  };
}

/** Anglická stránka: jiný jazyk náhledu a hreflang na českou dvojici. */
export function enMetadata({ cs, ...page }: PageSeo & { path: string; cs: string }): Metadata {
  const meta = pageMetadata(page);
  return {
    ...meta,
    alternates: { canonical: page.path, languages: { en: page.path, cs } },
    openGraph: { ...meta.openGraph, locale: "en_US" },
  };
}

// Obrazovky aplikace pro strukturovaná data: stejné, v jakém pořadí jdou po úvodní stránce.
const appScreens = [
  ...home.parts.slice(0, 2).flatMap((p) => p.chapters.map((c) => c.screen)),
  home.vault.screen,
  ...home.parts[2].chapters.map((c) => c.screen),
  ...home.flex.phones.map((p) => p.screen),
];

/**
 * Strukturovaná data úvodní stránky (schema.org, JSON-LD), jeden propojený graf:
 * kdo web provozuje (Organization), web (WebSite), stránka (WebPage), aplikace (MobileApplication)
 * a otázky s odpověďmi (FAQPage). Všechno odpovídá tomu, co je na stránce vidět.
 *
 * Schválně tu NENÍ hodnocení (aggregateRating): žádné skutečné recenze zatím nemáme a vymyšlené
 * hodnocení je porušení pravidel vyhledávačů. Bez něj Google u aplikace hvězdičky neukáže,
 * data ale pořád říkají, co Vandr je, kolik stojí a kde se stahuje. FAQPage Google od května 2026
 * ve výsledcích neukazuje, Seznam ano.
 */
export function homeStructuredData() {
  const id = (name: string) => `${site.url}/#${name}`;
  // Odkaz do obchodu bez zdroje návštěvy (referrer patří jen ke kliknutí člověka).
  const play = stores.android || googlePlayDefault;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": id("organization"),
        name: site.name,
        url: `${site.url}/`,
        logo: { "@type": "ImageObject", url: `${site.url}/logo.png`, width: 512, height: 512 },
        email: site.contactEmail,
        sameAs: [site.instagram, site.tiktok],
      },
      {
        "@type": "WebSite",
        "@id": id("website"),
        name: site.name,
        url: `${site.url}/`,
        inLanguage: "cs",
        publisher: { "@id": id("organization") },
      },
      {
        "@type": "WebPage",
        "@id": id("webpage"),
        url: `${site.url}/`,
        name: copy.title,
        description: copy.description,
        inLanguage: "cs",
        isPartOf: { "@id": id("website") },
        about: { "@id": id("app") },
        mainEntity: { "@id": id("app") },
        primaryImageOfPage: { "@type": "ImageObject", url: `${site.url}/opengraph-image` },
      },
      {
        "@type": "MobileApplication",
        "@id": id("app"),
        name: site.name,
        url: `${site.url}/`,
        description: copy.description,
        image: `${site.url}/logo.png`,
        screenshot: appScreens.map((s) => `${site.url}/screens/${s}.webp`),
        applicationCategory: "TravelApplication",
        operatingSystem: "Android, iOS",
        inLanguage: "cs",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "CZK" },
        installUrl: [play, stores.ios],
        downloadUrl: [play, stores.ios],
        publisher: { "@id": id("organization") },
        sameAs: [stores.android, stores.ios].filter(Boolean),
      },
      {
        "@type": "FAQPage",
        "@id": id("faq"),
        inLanguage: "cs",
        isPartOf: { "@id": id("webpage") },
        mainEntity: home.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
