import Image, { type StaticImageData } from "next/image";
import chaty from "../../public/screens/chaty.webp";
import gem from "../../public/screens/gem.webp";
import hlasovani from "../../public/screens/hlasovani.webp";
import kontrola from "../../public/screens/kontrola.webp";
import planovac from "../../public/screens/planovac.webp";
import profil from "../../public/screens/profil.webp";
import report from "../../public/screens/report.webp";
import rok from "../../public/screens/rok.webp";
import rozvrh from "../../public/screens/rozvrh.webp";
import skupina from "../../public/screens/skupina.webp";
import souhrn from "../../public/screens/souhrn.webp";
import vydaje from "../../public/screens/vydaje.webp";

// Obrazovky aplikace (public/screens, skript npm run build:screens).
// Importují se jako soubory, ne adresou /screens/..., ze dvou důvodů:
// 1. adresa pak nese otisk obsahu, takže prohlížeč i CDN si obrázek smí nechat rok (immutable)
//    a po přegenerování obrazovek se hned ukáže nová verze, ne měsíc stará z mezipaměti,
// 2. šířku a výšku si Next přečte ze souboru, takže místo pro obrázek sedí a nic neposkočí (CLS).
// Nová obrazovka: přidat import sem a do `screens`.
const screens: Record<string, StaticImageData> = {
  chaty,
  gem,
  hlasovani,
  kontrola,
  planovac,
  profil,
  report,
  rok,
  rozvrh,
  skupina,
  souhrn,
  vydaje,
};

// Telefon s obrazovkou aplikace.
// lcp: největší obrázek nad ohybem (hlavní telefon v úvodu). Prohlížeč ho začne stahovat hned
// z hlavičky stránky a s vysokou prioritou, před skripty a obrázky níž. Použít jen jednou na stránce.
export function Phone({
  screen,
  alt,
  sizes,
  lcp = false,
  className,
}: {
  screen: string;
  alt: string;
  sizes: string;
  lcp?: boolean;
  className?: string;
}) {
  const src = screens[screen];
  if (!src) return null;
  return (
    <div className={`phone${className ? ` ${className}` : ""}`}>
      <Image src={src} sizes={sizes} alt={alt} preload={lcp} fetchPriority={lcp ? "high" : undefined} />
    </div>
  );
}
