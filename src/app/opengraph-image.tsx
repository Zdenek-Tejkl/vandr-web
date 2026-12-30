import { copy } from "@/lib/copy";
import { ogImage, ogSize } from "@/lib/og";
import { ogImageAlt } from "@/lib/seo";

export const alt = ogImageAlt;
export const size = ogSize;
export const contentType = "image/png";

export default async function OpengraphImage() {
  return ogImage({
    main: copy.hero.main,
    accent: copy.hero.accent,
    line: "Skupina pro každou cestu, report na profil a hidden gems od kamarádů. Stáhni si Vandr pro iPhone i Android.",
  });
}
