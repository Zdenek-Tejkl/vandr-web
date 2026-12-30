/* eslint-disable @next/next/no-img-element -- fotky jsou z úložiště Vandru v různých rozměrech, next/image by potřeboval povolit doménu */
import Link from "next/link";
import { copy } from "@/lib/copy";
import { photoCount } from "@/lib/tripShare";
import type { SharedTrip } from "@/lib/tripShareData";
import { Logo } from "./Brand";
import { DownloadButton, IphoneWaitlist, PlayBadge } from "./Download";
import { JoinProvider } from "./JoinProvider";

const utm = { source: "cesta", medium: "odkaz", campaign: "blizci" };

function countryName(code: string): string {
  try {
    return new Intl.DisplayNames(["cs"], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
}

function dateRange(start: string | null, end: string | null): string | null {
  const f = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("cs-CZ", { day: "numeric", month: "numeric", year: "numeric" });
  if (start && end && start !== end) return `${f(start)} až ${f(end)}`;
  if (start) return f(start);
  return null;
}

// Stránka cesty pro blízké bez appky (máma, babička): fotky a pár údajů, nic víc. Jeden nenásilný odkaz na stažení.
export function SharedTripPage({ trip, ok }: { trip: SharedTrip | null; ok: boolean }) {
  const c = copy.trip;
  const bad = !ok || trip?.status === "not_found";
  const gone = !bad && trip?.status === "gone";
  const show = !bad && !gone && trip?.status === "ok" ? trip : null;
  // Databáze neodpověděla: neříkat mámě, že má špatný odkaz.
  const failed = !bad && trip === null;
  const dates = show ? dateRange(show.startDate, show.endDate) : null;

  return (
    <JoinProvider>
      <header className="top">
        <div className="wrap top-in">
          <Link href="/" className="top-logo" aria-label="Vandr">
            <Logo id="cat-top" />
          </Link>
          <DownloadButton place="top" utm={utm} />
        </div>
      </header>

      <main className="shared">
        <div className="wrap">
          {show ? (
            <>
              <p className="eyebrow eyebrow-light">{show.live ? c.eyebrowLive : c.eyebrow}</p>
              <h1 className="shared-title">{show.title}</h1>
              <p className="shared-meta">
                {show.ownerName ? (
                  <>
                    {c.by} <strong>{show.ownerName}</strong>
                  </>
                ) : null}
                {dates ? <span> · {dates}</span> : null}
                {show.photos.length ? (
                  <span>
                    {" "}
                    · {photoCount(show.photos.length)}
                  </span>
                ) : null}
              </p>
              {show.countries.length ? (
                <ul className="shared-countries">
                  {show.countries.map((cc) => (
                    <li key={cc}>{countryName(cc)}</li>
                  ))}
                </ul>
              ) : null}
              {show.note ? <p className="shared-note">{show.note}</p> : null}

              {show.photos.length ? (
                <div className="shared-grid">
                  {show.photos.map((p, i) => (
                    <a key={p.src} href={p.src} target="_blank" rel="noopener noreferrer" className="shared-photo">
                      <img
                        src={p.src}
                        alt=""
                        width={p.width ?? undefined}
                        height={p.height ?? undefined}
                        loading={i < 4 ? "eager" : "lazy"}
                        decoding="async"
                      />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="sub">{c.emptyPhotos}</p>
              )}

              <section className="card shared-cta">
                <h2>{c.ctaTitle}</h2>
                <p>{c.ctaText}</p>
                <div className="os-hide-ios">
                  <PlayBadge place="trip" utm={utm} />
                </div>
                <div className="os-only-ios">
                  <IphoneWaitlist id="email-trip" place="trip" />
                </div>
              </section>
            </>
          ) : (
            <>
              <h1 className="shared-title">{failed ? c.errorTitle : gone ? c.goneTitle : c.badTitle}</h1>
              <p className="sub">{failed ? c.errorText : gone ? c.goneText : c.badText}</p>
              <div className="cta">
                <DownloadButton place="trip" utm={utm} />
              </div>
            </>
          )}
        </div>
      </main>
    </JoinProvider>
  );
}
