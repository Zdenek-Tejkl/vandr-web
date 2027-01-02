"use client";

import { track } from "@vercel/analytics";
import { useMemo, useSyncExternalStore } from "react";
import { downloadPath, iosWaitlist, stores } from "@/lib/config";
import { copy } from "@/lib/copy";
import { platformOf, storeUrl, utmFrom, type Platform, type Utm } from "@/lib/download";
import { DownloadIcon, PhoneIcon } from "./Icons";
import { WaitlistForm } from "./WaitlistForm";

type Place = "hero" | "top" | "final" | "invite" | "trip";

const noop = () => () => {};
// Zařízení a adresa se za života stránky nemění, stačí je přečíst jednou po načtení.
const readVisitor = () => `${navigator.userAgent}\n${navigator.maxTouchPoints}\n${window.location.search}`;

/** Zařízení a zdroj návštěvy (až v prohlížeči, na serveru je to obecné tlačítko). */
function useVisitor(): { platform: Platform; utm: Utm } {
  const key = useSyncExternalStore(noop, readVisitor, () => "");
  return useMemo(() => {
    if (!key) return { platform: "other", utm: {} };
    const [ua, touch, search] = key.split("\n");
    let platform = platformOf(ua);
    // iPad se hlásí jako Mac, pozná se podle dotyku.
    if (platform === "other" && /Macintosh/.test(ua) && Number(touch) > 1) platform = "ios";
    return { platform, utm: utmFrom(new URLSearchParams(search)) };
  }, [key]);
}

function report(store: string, place: Place) {
  try {
    track("download_click", { store, place });
  } catch {
    // měření nesmí rozbít odkaz
  }
}

/**
 * Oficiální odznak Google Play (česká verze z play.google.com/intl/.../badges, beze změn).
 * Vede na výpis aplikace se zdrojem návštěvy v parametru referrer (Play Install Referrer).
 * Pravidla Googlu: odznak neměnit, jen škálovat, a vždy vést na Google Play.
 */
export function PlayBadge({ place, utm: fixedUtm, lang = "cs" }: { place: Place; utm?: Utm; lang?: "cs" | "en" }) {
  const label = lang === "en" ? "Get it on Google Play" : copy.download.android;
  const visitor = useVisitor();
  const href = storeUrl("android", stores, fixedUtm ?? visitor.utm) ?? stores.android;
  return (
    <a className="play-badge" href={href} onClick={() => report("android", place)} aria-label={label}>
      {/* eslint-disable-next-line @next/next/no-img-element -- malý statický odznak, optimalizace netřeba */}
      <img src={`/badges/google-play-${lang}.png`} width={646} height={250} alt={label} />
    </a>
  );
}

/**
 * Oficiální odznak Applu (česká verze z toolbox.marketingtools.apple.com, beze změn).
 * Pravidla Applu: odznak neměnit, jen škálovat.
 */
export function AppStoreBadge({ place, utm: fixedUtm }: { place: Place; utm?: Utm }) {
  const visitor = useVisitor();
  const href = storeUrl("ios", stores, fixedUtm ?? visitor.utm) ?? stores.ios;
  return (
    <a className="appstore-badge" href={href} onClick={() => report("ios", place)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- malý statický odznak, optimalizace netřeba */}
      <img src="/badges/app-store-cs.svg" width={120} height={40} alt={copy.download.appStore} />
    </a>
  );
}

/**
 * Waiting list pro iPhone: jedna věta a formulář. Dokud není Vandr v App Storu.
 * Musí být uvnitř JoinProvider. id formuláře musí být na stránce jedinečné.
 */
export function IphoneWaitlist({
  id,
  place = "hero",
  primary = false,
  ask = false,
}: {
  id: string;
  place?: Place;
  primary?: boolean;
  ask?: boolean;
}) {
  if (!iosWaitlist) return <AppStoreBadge place={place} />;
  return (
    <div className="iphone-wait">
      <p className="iphone-line">
        <PhoneIcon size={22} /> {ask ? `${copy.download.iphoneAsk} ${copy.download.iphone}` : copy.download.iphone}
      </p>
      <WaitlistForm id={id} primary={primary} />
      <p className="cta-note">{copy.download.iphoneNote}</p>
    </div>
  );
}

/** Odkaz ke stažení se zdrojem návštěvy. Bez skriptu vede na /stahnout, které rozhodne na serveru. */
function smartHref(platform: Platform, utm: Utm): string {
  const direct = platform === "other" ? null : storeUrl(platform, stores, utm);
  if (direct) return direct;
  const q = new URLSearchParams();
  for (const [k, val] of Object.entries(utm)) if (val) q.set(`utm_${k}`, val);
  const qs = q.toString();
  return qs ? `${downloadPath}?${qs}` : downloadPath;
}

/**
 * Malé tlačítko v horní a spodní liště. Android jde rovnou na Google Play, počítač na /stahnout
 * (stránka s QR kódem), iPhone bez App Storu k formuláři waiting listu.
 */
export function DownloadButton({ place, utm: fixedUtm }: { place: Place; utm?: Utm }) {
  const visitor = useVisitor();
  const utm = fixedUtm ?? visitor.utm;
  if (visitor.platform === "ios" && iosWaitlist) {
    return (
      <a className="btn btn-sm" href="#iphone" onClick={() => report("ios_waitlist", place)}>
        <PhoneIcon size={18} />
        {copy.download.topIos}
      </a>
    );
  }
  return (
    <a
      className="btn btn-sm"
      href={smartHref(visitor.platform, utm)}
      onClick={() => report(visitor.platform === "other" ? "smart" : visitor.platform, place)}
    >
      <DownloadIcon size={18} />
      {copy.download.top}
    </a>
  );
}
