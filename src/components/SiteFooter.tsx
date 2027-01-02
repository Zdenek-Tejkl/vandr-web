import Link from "next/link";
import { features } from "@/content/features";
import guides from "@/data/guides.json";
import { site } from "@/lib/config";
import { copy } from "@/lib/copy";
import { ConsentSettings } from "./ClarityConsent";

// Dvanáct zemí, kam se z Česka jezdí nejčastěji.
const top = ["HR", "IT", "GR", "ES", "AL", "ME", "AT", "SK", "PT", "FR", "GE", "TH"];

export function SiteFooter() {
  const countries = top.flatMap((code) => guides.filter((g) => g.code === code));
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="foot-cols">
          <nav aria-label="Co Vandr umí">
            <h2>Co Vandr umí</h2>
            <ul>
              {features.map((f) => (
                <li key={f.slug}>
                  <Link href={`/${f.slug}`} prefetch={false}>
                    {f.nav}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Země" className="foot-countries">
            <h2>Kam s partou</h2>
            <ul>
              {countries.map((c) => (
                <li key={c.code}>
                  <Link href={`/zeme/${c.slug}`} prefetch={false}>
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Vandr">
            <h2>Vandr</h2>
            <ul>
              <li>
                <Link href="/zasady-ochrany-osobnich-udaju" prefetch={false}>
                  {copy.privacyLink}
                </Link>
              </li>
              <li>
                <Link href="/smazani-uctu" prefetch={false}>
                  Smazání účtu
                </Link>
              </li>
              <li>
                <a href={site.instagram} target="_blank" rel="noopener">
                  Instagram
                </a>
              </li>
              <li>
                <a href={site.tiktok} target="_blank" rel="noopener">
                  TikTok
                </a>
              </li>
              <li>
                <Link href="/en" hrefLang="en" lang="en" prefetch={false}>
                  English
                </Link>
              </li>
              <li>
                <ConsentSettings className="foot-btn" />
              </li>
            </ul>
          </nav>
        </div>
        <div className="foot-end">
          <span>{copy.footer}</span>
          <span>{copy.download.trademark}</span>
        </div>
      </div>
    </footer>
  );
}
