import Image from "next/image";
import Link from "next/link";
import kotor from "../../public/demo/kotor.jpg";
import { home } from "@/content/home";
import { iosWaitlist } from "@/lib/config";
import { copy } from "@/lib/copy";
import { homeStructuredData } from "@/lib/seo";
import { cz } from "@/lib/typo";
import { AppStoreBadge, IphoneWaitlist, PlayBadge } from "./Download";
import { ChevronIcon } from "./Icons";
import { Contours, FinalCta } from "./FinalCta";
import { JoinProvider } from "./JoinProvider";
import { Phone } from "./Phone";
import { PlanetPicker } from "./PlanetPicker";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { Signpost } from "./Signpost";
import { TripPhone } from "./TripPhone";

// "Věta. Věta." na věty, každá na svůj řádek.
const sentences = (s: string) => s.split(/(?<=[.!?])\s+/);

type Part = (typeof home.parts)[number];

// Každá přímá řeč na vlastní řádek, aby úvodní uvozovka mohla viset vlevo.
function quoted(s: string) {
  if (!s.includes("„")) return cz(s);
  return cz(s)
    .split(/(?=„)/)
    .map((line) => (
      <span key={line} className={line.startsWith("„") ? "quote-line quote-hang" : "quote-line"}>
        {line.trimEnd()}{" "}
      </span>
    ));
}

// Kapitoly jedné části cesty. Na počítači vedle nich stojí jeden telefon, na mobilu má každá svůj.
function Chapters({ parts, id }: { parts: Part[]; id?: string }) {
  const screens = parts.flatMap((p) => p.chapters.map(({ id, screen, alt }) => ({ id, screen, alt })));
  return (
    <section className="chapters" id={id}>
      <div className="wrap chapters-grid">
        <div className="chapters-text">
          {parts.map((part) => (
            <div key={part.sign} className="part">
              <Signpost title={part.sign} note={part.note} as="h2" />
              {part.chapters.map((c) => (
                <article key={c.id} id={c.id} className="chapter">
                  <p className="chapter-before">{quoted(c.before)}</p>
                  <h3 className="h-md">{cz(c.title)}</h3>
                  <p className="lead">{cz(c.text)}</p>
                  <Link href={c.link.href} className="more-link" prefetch={false}>
                    {c.link.label}
                  </Link>
                  <div className="chapter-phone">
                    <Phone screen={c.screen} alt={c.alt} sizes="(min-width: 1024px) 1px, 280px" />
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
        <div className="chapters-side">
          <TripPhone screens={screens} />
        </div>
      </div>
    </section>
  );
}

// Jedna stránka, jeden cíl: stáhnout aplikaci.
// Android: odznak Google Play hned nahoře, pak v liště, dole na mobilu a na konci stránky.
// iPhone: odznak App Storu.
// Počítač: oba odznaky, na konci i QR kód.
// Co se komu ukáže, řídí třídy os-* podle html[data-os] (skript v layout.tsx), takže stránka
// zůstává statická a nic neproblikne. Bez skriptu se ukáže verze pro počítač.
export function Landing({ refCode }: { refCode?: string } = {}) {
  const jsonLd = homeStructuredData();
  const { hero, chaos, parts, vault, planet, flex, swap, story, faq } = home;

  return (
    <JoinProvider refCode={refCode}>
      <SiteHeader />

      <main className="home">
        <section className="hero2">
          <Contours />
          <div className="wrap hero2-in">
            <div className="hero2-copy">
              <h1 className="h-xl">
                <span>{copy.hero.main}</span> <span>{copy.hero.accent}</span>
              </h1>
              <p className="lead">{cz(hero.sub)}</p>
              <div className="cta" id="hero-cta">
                <div className="os-hide-ios">
                  <PlayBadge place="hero" />
                  {iosWaitlist ? (
                    <a className="iphone-link os-only-desktop" href="#iphone">
                      {copy.download.iphoneLink}
                    </a>
                  ) : (
                    <div className="os-only-desktop">
                      <AppStoreBadge place="hero" />
                    </div>
                  )}
                  <p className="cta-note">{copy.download.note}</p>
                </div>
                <div className="os-only-ios">
                  <IphoneWaitlist id="email-hero" primary />
                </div>
              </div>
              <a className="more-link" href="#co-umi">
                {hero.more}
              </a>
            </div>
          </div>
          <div className="hero2-planet">
            <PlanetPicker size="hero" />
          </div>
          {/* Jen na počítači: ať je appka vidět hned. Na mobilu je skrytý a nestahuje se. */}
          <Phone screen={parts[1].chapters[2].screen} alt={parts[1].chapters[2].alt} sizes="(min-width: 1024px) 260px, 1px" className="hero2-phone" eager />
        </section>

        <section className="band chaos" aria-labelledby="chaos-title">
          <div className="wrap chaos-grid">
            <div className="chaos-copy">
              <h2 id="chaos-title" className="chaos-title">
                {sentences(chaos.title).map((s) => (
                  <span key={s}>{s} </span>
                ))}
              </h2>
              <p className="lead">{cz(chaos.text)}</p>
            </div>
            <figure className="group-chat">
              <figcaption>{chaos.chatName}</figcaption>
              <ul>
                {chaos.chat.map((m) => (
                  <li key={m.text}>
                    <b>{m.who}</b>
                    <span>{m.text}</span>
                  </li>
                ))}
              </ul>
              <p>{chaos.seen}</p>
            </figure>
          </div>
          <div className="wrap chaos-turn">
            <p className="h-md">{chaos.turn}</p>
            <span className="route" aria-hidden="true" />
          </div>
        </section>

        <Chapters parts={parts.slice(0, 2)} id="co-umi" />

        <section className="band band-ink vault" aria-labelledby="vault-title">
          <div className="wrap vault-grid">
            <div className="vault-copy">
              <h2 id="vault-title" className="h-lg">
                {sentences(vault.title).map((s) => (
                  <span key={s}>{s} </span>
                ))}
              </h2>
              <p className="lead">{cz(vault.text)}</p>
              <ul>
                {vault.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <Link href={vault.link.href} className="more-link" prefetch={false}>
                {vault.link.label}
              </Link>
            </div>
            <Phone screen={vault.screen} alt={vault.alt} sizes="(min-width: 1024px) 320px, 280px" />
          </div>
        </section>

        <Chapters parts={parts.slice(2)} />

        <section className="band band-forest planet2" aria-labelledby="planet-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="planet-title" className="h-lg">
                {planet.title}
              </h2>
              <p className="lead">{cz(planet.text)}</p>
            </div>
            <PlanetPicker size="full" />
          </div>
        </section>

        <section className="band band-ochre flex" aria-labelledby="flex-title">
          <div className="wrap section-head">
            <h2 id="flex-title" className="h-lg">
              {flex.title}
            </h2>
            <p className="lead">{cz(flex.text)}</p>
          </div>
          {/* tabIndex: na mobilu se pás posouvá do stran i klávesnicí */}
          <ul className="fan" tabIndex={0} aria-labelledby="flex-title">
            {flex.phones.map((p) => (
              <li key={p.screen}>
                <Phone screen={p.screen} alt={p.alt} sizes="(min-width: 1024px) 300px, 250px" />
              </li>
            ))}
          </ul>
        </section>

        <section className="band swap" aria-labelledby="swap-title">
          <div className="wrap">
            <h2 id="swap-title" className="h-lg">
              {swap.title}
            </h2>
            <ul>
              {swap.rows.map((r) => (
                <li key={r.now}>
                  <s>{r.old}</s>
                  <b>{r.now}</b>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="band story2" aria-labelledby="story-title">
          <div className="wrap story2-grid">
            <div className="story2-copy">
              <h2 id="story-title" className="h-lg">
                {story.title}
              </h2>
              {story.paragraphs.map((t) => (
                <p key={t} className="lead">
                  {cz(t)}
                </p>
              ))}
            </div>
            <figure className="story2-visual">
              <div className="story2-photo">
                <Image src={kotor} alt={story.place} fill sizes="(min-width: 1024px) 520px, 100vw" />
                <span>{story.place}</span>
              </div>
              <div className="story2-chat">
                {story.bubbles.map((b, i) => (
                  <p key={b.text} className={i === 0 ? "mine" : undefined}>
                    <b>{b.who}</b>
                    {b.text}
                  </p>
                ))}
              </div>
              <figcaption>
                <a
                  href="https://commons.wikimedia.org/wiki/File:Kotor-Montenegro-Scurda.jpg"
                  target="_blank"
                  rel="noopener"
                >
                  Foto: Bjørn Christian Tørrissen, CC BY-SA 4.0
                </a>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="band faq2" aria-labelledby="faq-title">
          <div className="wrap faq2-grid">
            <h2 id="faq-title" className="h-lg">
              {faq.title}
            </h2>
            <div>
              {faq.items.map((f) => (
                <details key={f.q}>
                  <summary>
                    {f.q} <ChevronIcon size={26} />
                  </summary>
                  <p>{cz(f.a)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <FinalCta />
      </main>

      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </JoinProvider>
  );
}
