import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PlayBadge } from "@/components/Download";
import { FinalCta } from "@/components/FinalCta";
import { JoinProvider } from "@/components/JoinProvider";
import { breadcrumbLd, Crumbs, Faq, faqLd, JsonLd } from "@/components/PageBits";
import { Phone } from "@/components/Phone";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { featureBySlug, features } from "@/content/features";
import { iosWaitlist } from "@/lib/config";
import { copy } from "@/lib/copy";
import { pageMetadata } from "@/lib/seo";
import { MAP_PATH } from "@/lib/seo-pages";
import "../../pages.css";

// Stránky funkcí (src/content/features.ts). Jiné adresy na této úrovni jsou 404.
export const dynamicParams = false;
export const generateStaticParams = () => features.map((f) => ({ slug: f.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const f = featureBySlug((await params).slug);
  if (!f) return {};
  return pageMetadata({ title: f.title, description: f.description, path: `/${f.slug}` });
}

// Cíl odkazu "related": funkce, nebo velká mapa.
function relatedLink(slug: string) {
  if (`/${slug}` === MAP_PATH) return { href: MAP_PATH, title: "Mapa navštívených zemí", note: "Zdarma a bez registrace" };
  const f = featureBySlug(slug);
  return f ? { href: `/${f.slug}`, title: f.nav, note: f.h1 } : null;
}

export default async function FeaturePage({ params }: Props) {
  const f = featureBySlug((await params).slug);
  if (!f) notFound();
  const crumbs = [
    { name: "Úvod", path: "/" },
    { name: f.nav, path: `/${f.slug}` },
  ];

  return (
    <JoinProvider>
      <JsonLd data={[breadcrumbLd(crumbs), faqLd([f.answer, ...f.faq])]} />
      <SiteHeader />
      <main className="pg">
        <section className="pg-hero band-forest">
          <div className="wrap">
            <Crumbs crumbs={crumbs} />
            <div className="pg-hero-grid">
              <div className="pg-hero-copy">
                <h1 className="h-xl">{f.h1}</h1>
                <p className="lead">{f.lead}</p>
                <div className="pg-cta" id="hero-cta">
                  <div className="os-hide-ios">
                    <PlayBadge place="hero" />
                  </div>
                  {iosWaitlist && (
                    <div className="os-only-ios">
                      <a className="btn" href="#iphone">
                        {copy.download.topIos}
                      </a>
                    </div>
                  )}
                </div>
              </div>
              <Phone screen={f.screen} alt={f.alt} sizes="(min-width: 900px) 320px, 68vw" lcp className="pg-phone" />
            </div>
          </div>
        </section>

        <section className="band pg-answer">
          <div className="wrap">
            <h2 className="h-md">{f.answer.q}</h2>
            <p className="pg-big">{f.answer.a}</p>
          </div>
        </section>

        <section className="band">
          <div className="wrap pg-split">
            <h2 className="h-lg">{f.before.title}</h2>
            <p className="pg-big">{f.before.text}</p>
          </div>
        </section>

        <section className="band pg-route">
          <div className="wrap">
            <h2 className="h-lg">{f.steps.title}</h2>
            <ol className="trail">
              {f.steps.items.map((s) => (
                <li key={s.title}>
                  <span className="trail-mark" aria-hidden="true" />
                  <h3 className="h-md">{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {f.second && (
          <section className="band band-forest">
            <div className="wrap pg-duo">
              <Phone screen={f.second.screen} alt={f.second.alt} sizes="(min-width: 900px) 320px, 68vw" className="pg-phone" />
              <div>
                <h2 className="h-lg">{f.second.title}</h2>
                <p className="pg-big">{f.second.text}</p>
              </div>
            </div>
          </section>
        )}

        <section className="band band-ochre">
          <div className="wrap">
            <h2 className="h-lg">{f.tips.title}</h2>
            <ul className="pg-tips">
              {f.tips.items.map((t) => (
                <li key={t.title}>
                  <h3 className="h-md">{t.title}</h3>
                  <p>{t.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Faq items={f.faq} />

        <section className="band pg-related">
          <div className="wrap">
            <h2 className="h-lg">Kam dál</h2>
            <ul className="plates">
              {f.related.map((slug) => {
                const r = relatedLink(slug);
                return (
                  r && (
                    <li key={slug}>
                      <Link className="plate" href={r.href}>
                        <span className="trail-mark" aria-hidden="true" />
                        <span className="plate-text">
                          <b>{r.title}</b>
                          <span>{r.note}</span>
                        </span>
                      </Link>
                    </li>
                  )
                );
              })}
            </ul>
          </div>
        </section>

        <FinalCta />
      </main>
      <SiteFooter />
    </JoinProvider>
  );
}
