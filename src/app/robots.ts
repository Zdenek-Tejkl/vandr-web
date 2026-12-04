import type { MetadataRoute } from "next";
import { site } from "@/lib/config";

export default function robots(): MetadataRoute.Robots {
  // Náhledy z Vercelu (preview) do vyhledávače nepatří vůbec.
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    // Stránky, které do vyhledávače nepatří (/p/, /odhlasit, /potvrdit, /auth, /admin), tu
    // schválně NEJSOU. Mají značku noindex a hlavičku X-Robots-Tag (next.config.ts) a ty robot
    // uvidí jen tehdy, když stránku smí stáhnout. Zákaz v robots.txt adresu z vyhledávače
    // nedostane: když na ni někdo odkáže, zůstane tam bez popisu, u pozvánky i s kódem v adrese.
    // Zakázané je jen to, co stránka není: API a přesměrování ke stažení.
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/stahnout"] },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
