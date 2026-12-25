import { FinalCta } from "@/components/FinalCta";
import { JoinProvider } from "@/components/JoinProvider";
import { breadcrumbLd, Crumbs, Faq, faqLd, JsonLd } from "@/components/PageBits";
import { Phone } from "@/components/Phone";
import { PlanetPicker } from "@/components/PlanetPicker";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/lib/config";
import { pageMetadata } from "@/lib/seo";
import { MAP_PATH, mapFaq, mapSeo } from "@/lib/seo-pages";
import "../pages.css";

export const metadata = pageMetadata({ ...mapSeo, path: MAP_PATH });

const crumbs = [
  { name: "Úvod", path: "/" },
  { name: "Mapa navštívených zemí", path: MAP_PATH },
];

export default function VisitedMapPage() {
  return (
    <JoinProvider>
      <JsonLd
        data={[
          breadcrumbLd(crumbs),
          faqLd(mapFaq),
          {
            "@type": "WebApplication",
            name: "Mapa navštívených zemí",
            url: `${site.url}${MAP_PATH}`,
            description: mapSeo.description,
            inLanguage: "cs",
            applicationCategory: "TravelApplication",
            operatingSystem: "All",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "CZK" },
          },
        ]}
      />
      <SiteHeader />
      <main className="pg">
        <section className="pg-hero band-forest pg-map">
          <div className="wrap">
            <Crumbs crumbs={crumbs} />
            <h1 className="h-xl pg-title">Mapa navštívených zemí</h1>
            <p className="lead">Ťukej na země, kde už máš zářez, a uvidíš, kolik světa máš za sebou. Zdarma a bez registrace.</p>
            <PlanetPicker size="full" />
          </div>
        </section>

        <section className="band">
          <div className="wrap pg-duo">
            <div>
              <h2 className="h-lg">Jak to funguje</h2>
              <p className="pg-big">Vyber zemi na planetě, nebo ji najdi podle názvu. Počítadlo hned ukáže, kolik světa to dělá.</p>
              <p className="pg-big">Výběr se ukládá jen ve tvém prohlížeči.</p>
            </div>
            <Phone
              screen="profil"
              alt="Vandr: profil s planetou, 19 zemí, 4 kontinenty a 18 odznaků"
              sizes="(min-width: 900px) 320px, 68vw"
              className="pg-phone"
            />
          </div>
        </section>

        <Faq items={mapFaq} />
        <FinalCta />
      </main>
      <SiteFooter />
    </JoinProvider>
  );
}
