import type { MetadataRoute } from "next";
import { features } from "@/content/features";
import { site } from "@/lib/config";
import { guides } from "@/lib/guides";
import { CONTENT_DATE, MAP_PATH } from "@/lib/seo-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: CONTENT_DATE, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/en`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}${MAP_PATH}`, lastModified: CONTENT_DATE, changeFrequency: "monthly", priority: 0.8 },
    ...features.map((f) => ({
      url: `${site.url}/${f.slug}`,
      lastModified: CONTENT_DATE,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${site.url}/zeme`, lastModified: CONTENT_DATE, changeFrequency: "monthly", priority: 0.7 },
    ...guides.map((g) => ({
      url: `${site.url}/zeme/${g.slug}`,
      lastModified: g.currency.rate_date,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    { url: `${site.url}/zasady-ochrany-osobnich-udaju`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/en/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/smazani-uctu`, changeFrequency: "yearly", priority: 0.1 },
  ];
}
