import { features } from "@/content/features";
import { home } from "@/content/home";
import { site } from "@/lib/config";
import { copy } from "@/lib/copy";
import { guides } from "@/lib/guides";
import { MAP_PATH } from "@/lib/seo-pages";

// Stručný přehled webu pro jazykové modely (llmstxt.org).
export const dynamic = "force-static";

export function GET() {
  const text = [
    "# Vandr",
    "",
    `> ${copy.description}`,
    "",
    "## Otázky a odpovědi",
    ...home.faq.items.map((f) => `- ${f.q} ${f.a}`),
    ...features.map((f) => `- ${f.answer.q} ${f.answer.a}`),
    "",
    "## Co Vandr umí",
    ...features.map((f) => `- [${f.nav}](${site.url}/${f.slug}): ${f.description}`),
    "",
    "## Nástroje a přehledy",
    `- [Mapa navštívených zemí](${site.url}${MAP_PATH}): zdarma a bez registrace`,
    `- [Víza, měna a počasí podle zemí](${site.url}/zeme)`,
    "",
    "## Země",
    ...guides.map((g) => `- [${g.name}](${site.url}/zeme/${g.slug})`),
    "",
    "## Kontakt",
    `- E-mail: ${site.contactEmail}`,
    "",
  ].join("\n");
  return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
