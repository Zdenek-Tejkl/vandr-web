import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Brand";
import { PlayBadge } from "@/components/Download";
import { Contours } from "@/components/FinalCta";
import { ChevronIcon } from "@/components/Icons";
import { Phone } from "@/components/Phone";
import { Signpost } from "@/components/Signpost";
import { TripPhone } from "@/components/TripPhone";
import { home } from "@/content/home-en";
import { site } from "@/lib/config";
import { enMetadata } from "@/lib/seo";

export const metadata: Metadata = enMetadata({ title: home.title, description: home.description, path: "/en", cs: "/" });

// Anglický úvod: jedna stránka, jen Android (iPhone je zatím v App Storu jen v Česku a česky).
export default function EnglishHome() {
  return (
    <div lang="en">
      <header className="top site-top">
        <div className="wrap top-in">
          <Link href="/en" className="top-logo" aria-label="Vandr, home page" prefetch={false}>
            <Logo id="cat-top" />
          </Link>
          <Link href="/" hrefLang="cs" lang="cs" className="more-link" prefetch={false}>
            Česky
          </Link>
        </div>
      </header>

      <main className="home">
        <section className="hero2 hero2-en">
          <Contours />
          <div className="wrap hero2-in">
            <div className="hero2-copy">
              <h1 className="h-xl">
                <span>{home.hero.main}</span> <span>{home.hero.accent}</span>
              </h1>
              <p className="lead">{home.hero.sub}</p>
              <div className="cta">
                <PlayBadge place="hero" lang="en" />
                <p className="cta-note">{home.hero.note}</p>
              </div>
            </div>
          </div>
          <Phone screen={home.chapters[3].screen} alt={home.chapters[3].alt} sizes="(min-width: 1024px) 270px, 1px" className="hero2-phone" eager />
        </section>

        <section className="chapters">
          <div className="wrap chapters-grid">
            <div className="chapters-text">
              <div className="part">
                <Signpost title={home.sign.title} note={home.sign.note} as="h2" />
                {home.chapters.map((c) => (
                  <article key={c.id} id={c.id} className="chapter">
                    <p className="chapter-before">{c.before}</p>
                    <h3 className="h-md">{c.title}</h3>
                    <p className="lead">{c.text}</p>
                    <div className="chapter-phone">
                      <Phone screen={c.screen} alt={c.alt} sizes="(min-width: 1024px) 1px, 280px" />
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div className="chapters-side">
              <TripPhone screens={home.chapters.map(({ id, screen, alt }) => ({ id, screen, alt }))} />
            </div>
          </div>
        </section>

        <section className="band faq2" aria-labelledby="faq-title">
          <div className="wrap faq2-grid">
            <h2 id="faq-title" className="h-lg">
              {home.faq.title}
            </h2>
            <div>
              {home.faq.items.map((f) => (
                <details key={f.q}>
                  <summary>
                    {f.q} <ChevronIcon size={26} />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-foot">
        <div className="wrap">
          <div className="foot-end">
            <span>
              <Link href="/en/privacy" prefetch={false}>
                Privacy policy
              </Link>
              {" · "}
              <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
            </span>
            <span>Google Play and the Google Play logo are trademarks of Google LLC.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
