import data from "@/data/guides.json";

// Praktické informace o zemích (src/data/guides.json). Jen server: celý soubor nepatří do prohlížeče.

export type Guide = {
  code: string;
  slug: string;
  name: string;
  continent: string;
  currency: { code: string; name: string; rate_czk: number; rate_date: string; rate_note: string; cards: string };
  languages: { official: string[]; note: string };
  script: string;
  religion: string;
  culture: string[];
  culture_shocks: string[];
  scams: string[];
  visa_cz: { required: boolean; text: string };
  documents: string;
  safety: { level: number; text: string };
  getting_there: string;
  climate_city: string;
  /** 12 měsíců: [max °C, min °C, dny s deštěm] */
  climate_m: number[][];
  sources: string[];
};

// Ukrajinu na webu nevydáváme (MZV varuje před cestami na celé území).
export const guides = (data as unknown as Guide[]).filter((g) => g.code !== "UA");

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);
