import { downloadPath, site } from "@/lib/config";
import { home } from "@/content/home";
import { copy } from "@/lib/copy";
import { IphoneWaitlist, PlayBadge } from "./Download";
import { InstagramFollow } from "./InstagramFollow";
import { Qr } from "./Qr";

// Vrstevnice: jen v úvodu a v závěru. Kreslí se na serveru, pořád stejně.
export function Contours({ className }: { className?: string }) {
  const rings = Array.from({ length: 11 }, (_, k) => {
    const r = 50 + k * 46;
    const pts = Array.from({ length: 48 }, (_, i) => {
      const a = (i / 48) * Math.PI * 2;
      const w = 1 + 0.16 * Math.sin(3 * a + k * 0.45) + 0.09 * Math.sin(5 * a - k * 0.3);
      return `${Math.round(500 + Math.cos(a) * r * w * 1.25)} ${Math.round(400 + Math.sin(a) * r * w * 0.82)}`;
    });
    return `M${pts.join("L")}Z`;
  });
  return (
    <svg className={`contours ${className ?? ""}`} viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {rings.map((d) => (
        <path key={d} d={d} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

// Závěrečná výzva. Musí být uvnitř JoinProvider. id="stahnout" míří z /stahnout, id="iphone" z horní lišty.
export function FinalCta({ title = home.final.title, text = home.final.text }: { title?: string; text?: string }) {
  return (
    <section className="band band-forest final-cta" id="stahnout" aria-labelledby="final-title">
      <Contours />
      <div className="wrap" id="final-cta">
        <div className="fc-grid">
          <div className="fc-copy">
            <h2 id="final-title" className="h-lg">
              {title}
            </h2>
            <p className="lead">{text}</p>
            <div className="os-hide-ios fc-badge">
              <PlayBadge place="final" />
              <p className="cta-note">{copy.download.note}</p>
            </div>
            {/* Na Androidu se neukazuje, na iPhonu a počítači ano. */}
            <div className="os-hide-android fc-iphone" id="iphone">
              <IphoneWaitlist id="email-final" place="final" ask />
            </div>
          </div>
          <div className="fc-qr os-only-desktop">
            <Qr value={`${site.shortUrl}${downloadPath}?utm_source=qr`} label={copy.download.qrAlt} />
            <p>
              <b>{copy.download.qrTitle}</b>
              {copy.download.qrText}
            </p>
          </div>
        </div>
        <InstagramFollow />
      </div>
    </section>
  );
}
