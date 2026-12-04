import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // Obrazovky aplikace mají 780 px na šířku a na stránce jsou úzké (telefon), proto menší
    // kroky šířek než výchozí 640 až 3840: mobil s nižší hustotou displeje dostane 480 px místo
    // 640 px (o čtvrtinu menší soubor u největšího obrázku nad ohybem) a v HTML není osm variant
    // téhož souboru, které by se stejně nezvětšily.
    // Formát zůstává WebP (výchozí). AVIF by ubral další čtvrtinu, ale první návštěvník po
    // nasazení by na největší obrázek čekal déle (AVIF se kóduje pomaleji) a při zkoušce
    // místní server na AVIF opakovaně uvázl. Jistota má přednost.
    deviceSizes: [480, 640, 750, 828],
    imageSizes: [256, 384],
  },
  // Písma a obrázky aplikace pro generované obrázky se čtou ze souborů za běhu.
  outputFileTracingIncludes: {
    "/opengraph-image": ["./src/assets/fonts/**", "./src/assets/screens/**"],
    "/twitter-image": ["./src/assets/fonts/**", "./src/assets/screens/**"],
  },
  // Staré odkazy z doby waiting listu pro všechny vedou na úvod. Kód pozvánky jde dál v ?ref,
  // takže kdo se pak zapíše na waiting list pro iPhone, připíše se kamarádovi jako dřív.
  // /potvrdit zůstává stránkou (odkazy z e-mailů waiting listu).
  async redirects() {
    return [
      { source: "/r/:code", destination: "/?ref=:code&utm_source=pozvanka", permanent: false },
      { source: "/h/:variant", destination: "/", permanent: false },
      // Odkazy, které rozdává aplikace: profil (vandr.world/@jmeno, lidé si ho dávají do bia na
      // Instagramu) a sdílený příspěvek nebo cesta. Web pro ně zatím vlastní stránku nemá a končily
      // na 404 „Tady nic není“. Do té doby vedou na úvod se zdrojem návštěvy, takže kdo aplikaci
      // nemá, vidí, co Vandr je, a tlačítko ke stažení nese, odkud přišel (Google Play referrer:
      // utm_source=profil a jméno profilu v utm_campaign). Dočasné (307): až stránky vzniknou,
      // přesměrování se smaže. Jméno má stejný tvar jako v aplikaci (3 až 24 znaků, a-z 0-9 _ .).
      {
        source: "/@:username([A-Za-z0-9_.]{3,24})",
        destination: "/?utm_source=profil&utm_medium=odkaz&utm_campaign=:username",
        permanent: false,
      },
      { source: "/post/:id", destination: "/?utm_source=sdileni&utm_medium=odkaz&utm_campaign=post", permanent: false },
      { source: "/trip/:id", destination: "/?utm_source=sdileni&utm_medium=odkaz&utm_campaign=trip", permanent: false },
    ];
  },
  async headers() {
    // Stránky, které do vyhledávače nepatří: pozvánky (každá je soukromá), odkazy z e-mailů,
    // administrace, API a přesměrování ke stažení. Hlavička platí i pro odpovědi, které nejsou
    // HTML, a doplňuje značku noindex ve stránce. V robots.txt tyhle stránky zakázané nejsou,
    // jinak by robot zákaz indexace neviděl (viz src/app/robots.ts).
    const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      { source: "/p/:path*", headers: noindex },
      { source: "/api/:path*", headers: noindex },
      { source: "/admin/:path*", headers: noindex },
      { source: "/admin", headers: noindex },
      { source: "/odhlasit", headers: noindex },
      { source: "/potvrdit", headers: noindex },
      { source: "/auth", headers: noindex },
      { source: "/stahnout", headers: noindex },
    ];
  },
};

export default nextConfig;
