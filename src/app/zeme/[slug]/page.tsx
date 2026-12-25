import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FinalCta } from "@/components/FinalCta";
import { JoinProvider } from "@/components/JoinProvider";
import { breadcrumbLd, Crumbs, faqLd, JsonLd } from "@/components/PageBits";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { countryTo } from "@/content/country-to";
import { site } from "@/lib/config";
import { guideBySlug, guides, type Guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";
import { bestMonths, czDate, guideDescription, guideTitle, monthList, per100 } from "@/lib/seo-pages";
import { Climate } from "./Climate";
import { Converter } from "./Converter";
import "../../pages.css";

export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = guideBySlug((await params).slug);
  if (!g) return {};
  return pageMetadata({ title: guideTitle(g), description: guideDescription(g), path: `/zeme/${g.slug}` });
}

// Dalších nejvýš 12 zemí stejného kontinentu, počínaje od té následující v abecedě.
function neighbours(g: Guide) {
  const same = guides.filter((x) => x.continent === g.continent).sort((a, b) => a.name.localeCompare(b.name, "cs"));
  const at = same.findIndex((x) => x.slug === g.slug);
  return [...same.slice(at + 1), ...same.slice(0, at)].slice(0, 12);
}

const sourceName = (url: string) =>
  url.includes("mzv.gov.cz") ? "MZV ČR" : url.includes("open-meteo") ? "Open-Meteo (počasí)" : url.includes("cnb.cz") ? "ČNB (kurzy)" : new URL(url).hostname;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="topic">
      <h2 className="h-md">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

const List = ({ items }: { items: string[] }) => (
  <ul className="points">
    {items.map((t) => (
      <li key={t}>{t}</li>
    ))}
  </ul>
);

export default async function CountryPage({ params }: Props) {
  const g = guideBySlug((await params).slug);
  if (!g) notFound();
  const path = `/zeme/${g.slug}`;
  const crumbs = [
    { name: "Úvod", path: "/" },
    { name: "Země", path: "/zeme" },
    { name: g.name, path },
  ];
  const when = bestMonths(g);
  const to = countryTo[g.slug];
  const months = `${when.ideal ? "" : "Nejlíp vychází: "}${monthList(when.months)}`;
  const ask = {
    visa: `Potřebuješ ${to} vízum?`,
    when: `Kdy jet ${to}?`,
    docs: `Jaké doklady si vzít ${to}?`,
    way: `Jak se dostat ${to}?`,
  };
  const mzv = g.sources.find((s) => s.includes("mzv.gov.cz"));
  const risky = g.safety.level >= 3;
  const safety = (
    <Section title="Jak je to s bezpečností?">
      <p className={risky ? "warning" : undefined}>{g.safety.text}</p>
    </Section>
  );

  return (
    <JoinProvider>
      <JsonLd
        data={[
          breadcrumbLd(crumbs),
          faqLd([
            { q: ask.visa, a: g.visa_cz.text },
            { q: ask.when, a: months },
            { q: ask.docs, a: g.documents },
            { q: ask.way, a: g.getting_there },
          ]),
          {
            "@type": "WebPage",
            url: `${site.url}${path}`,
            name: guideTitle(g),
            description: guideDescription(g),
            inLanguage: "cs",
            dateModified: g.currency.rate_date,
            about: { "@type": "Country", name: g.name },
          },
        ]}
      />
      <SiteHeader />
      <main className="pg">
        <section className="pg-hero band-forest">
          <div className="wrap">
            <Crumbs crumbs={crumbs} />
            <h1 className="h-xl pg-title">{g.name}</h1>
            <p className="stamp">
              Údaje k {czDate(g.currency.rate_date)}. Před cestou si je ověř na{" "}
              {mzv ? <a href={mzv}>stránkách MZV</a> : "stránkách MZV"}.
            </p>
          </div>
        </section>

        {risky && (
          <div className="band pg-risk">
            <div className="wrap">{safety}</div>
          </div>
        )}

        <div className="band answers">
          <div className="wrap answers-grid">
            <section>
              <h2>{ask.visa}</h2>
              <p className={g.visa_cz.text.length > 80 ? "answers-long" : undefined}>{g.visa_cz.text}</p>
            </section>
            <section>
              <h2>Jaká je měna?</h2>
              <p>
                {g.currency.name}
                <small>
                  100{"\u00a0"}Kč ≈ {per100(g)}{"\u00a0"}{g.currency.code}
                </small>
              </p>
            </section>
            <section>
              <h2>Jakým jazykem se mluví?</h2>
              <p>{g.languages.official.join(", ")}</p>
            </section>
            <section>
              <h2>{ask.when}</h2>
              <p>{months}</p>
            </section>
          </div>
        </div>

        <div className="band topics">
          <div className="wrap">
            <Section title={ask.docs}>
              <p>{g.documents}</p>
            </Section>
            {!risky && safety}
            <Section title="Peníze a karty">
              <p>{g.currency.cards}</p>
              <Converter code={g.currency.code} rate={g.currency.rate_czk} date={czDate(g.currency.rate_date)} />
            </Section>
            <Section title="Počasí po měsících">
              <Climate g={g} />
            </Section>
            <Section title="Jazyk a zvyky">
              <p>{g.languages.note}</p>
              <p>
                Písmo: {g.script}. Náboženství: {g.religion}
              </p>
              <List items={g.culture} />
            </Section>
            <Section title="Co tě překvapí">
              <List items={g.culture_shocks} />
            </Section>
            <Section title="Na co si dát pozor">
              <List items={g.scams} />
            </Section>
            <Section title={ask.way}>
              <p>{g.getting_there}</p>
            </Section>
            <Section title="Zdroje">
              <p>
                Údaje k {czDate(g.currency.rate_date)}. Před cestou si je ověř na stránkách MZV.
              </p>
              <ul className="sources">
                {g.sources.map((s) => (
                  <li key={s}>
                    <a href={s} rel="noopener">
                      {sourceName(s)}
                    </a>
                  </li>
                ))}
              </ul>
            </Section>
          </div>
        </div>

        <nav className="band pg-next" aria-labelledby="next-title">
          <div className="wrap">
            <h2 className="h-lg" id="next-title">
              Kam ještě: {g.continent}
            </h2>
            <ul className="inline-links">
              {neighbours(g).map((n) => (
                <li key={n.slug}>
                  <Link href={`/zeme/${n.slug}`} prefetch={false}>
                    {n.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link className="more-link" href="/zeme">
                  Všechny země
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        <FinalCta title="Jedete tam s partou?" text="Založte cestu ve Vandru." />
      </main>
      <SiteFooter />
    </JoinProvider>
  );
}
