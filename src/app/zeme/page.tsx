import { FinalCta } from "@/components/FinalCta";
import { JoinProvider } from "@/components/JoinProvider";
import { breadcrumbLd, Crumbs, JsonLd } from "@/components/PageBits";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { guides } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";
import { continents, guidesIndexSeo, hint } from "@/lib/seo-pages";
import { CountrySearch } from "./CountrySearch";
import "../pages.css";

export const metadata = pageMetadata({ ...guidesIndexSeo, path: "/zeme" });

const crumbs = [
  { name: "Úvod", path: "/" },
  { name: "Země", path: "/zeme" },
];

export default function CountriesPage() {
  const groups = continents.map((continent) => ({
    continent,
    items: guides
      .filter((g) => g.continent === continent)
      .sort((a, b) => a.name.localeCompare(b.name, "cs"))
      .map((g) => ({ slug: g.slug, name: g.name, hint: hint(g) })),
  }));

  return (
    <JoinProvider>
      <JsonLd data={[breadcrumbLd(crumbs)]} />
      <SiteHeader />
      <main className="pg">
        <section className="pg-hero band-forest">
          <div className="wrap">
            <Crumbs crumbs={crumbs} />
            <h1 className="h-xl pg-title">Kam jedeš? Tady je to podstatné.</h1>
            <p className="lead">Víza, měna, počasí a na co si dát pozor. Bez omáčky.</p>
          </div>
        </section>
        <div className="band">
          <div className="wrap">
            <CountrySearch groups={groups} />
          </div>
        </div>
        <FinalCta />
      </main>
      <SiteFooter />
    </JoinProvider>
  );
}
