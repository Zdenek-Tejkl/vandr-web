import type { Metadata } from "next";
import { Landing } from "@/components/Landing";
import { copy } from "@/lib/copy";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({ title: copy.title, description: copy.description, path: "/" }),
  alternates: { canonical: "/", languages: { cs: "/", en: "/en" } },
};

// Statická stránka: žádná data, jen obsah a odkazy ke stažení.
export default function Home() {
  return <Landing />;
}
