import "server-only";
import { createClient } from "@supabase/supabase-js";
import { photoUrl } from "./tripShare";

/** Co o sdílené cestě smí vědět web: název, termín, země, jméno autora a vybrané fotky (bez polohy). */
export type SharedPhoto = { src: string; width: number | null; height: number | null; takenAt: string | null };

export type SharedTrip = {
  status: "ok" | "gone" | "not_found";
  title: string | null;
  note: string | null;
  live: boolean;
  startDate: string | null;
  endDate: string | null;
  countries: string[];
  ownerName: string | null;
  ownerAvatar: string | null;
  photos: SharedPhoto[];
};

const text = (v: unknown, max: number) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null);
const num = (v: unknown) => (typeof v === "number" && v > 0 ? Math.floor(v) : null);

/**
 * Sdílená cesta z databáze (Supabase, schéma "vandr", funkce get_trip_share_public).
 * Bez SUPABASE_URL a SUPABASE_SECRET_KEY, při chybě nebo když databáze neodpoví do 3 s vrací null.
 */
export async function sharedTrip(code: string): Promise<SharedTrip | null> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return null;
  try {
    const client = createClient(url, key, {
      db: { schema: "vandr" },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data, error } = await client.rpc("get_trip_share_public", { p_code: code }).abortSignal(AbortSignal.timeout(3000));
    if (error || !data || typeof data !== "object") return null;
    const row = data as Record<string, unknown>;
    const status = row.status === "ok" || row.status === "gone" ? row.status : "not_found";
    const owner = (row.owner ?? {}) as Record<string, unknown>;
    const photos = Array.isArray(row.photos) ? (row.photos as Record<string, unknown>[]) : [];
    return {
      status,
      title: text(row.title, 80),
      note: text(row.note, 2000),
      live: row.live === true,
      startDate: text(row.start_date, 10),
      endDate: text(row.end_date, 10),
      countries: Array.isArray(row.countries) ? row.countries.filter((c): c is string => typeof c === "string" && /^[A-Z]{2}$/.test(c)) : [],
      ownerName: text(owner.name, 60),
      ownerAvatar: typeof owner.avatar_url === "string" && /^https:\/\//.test(owner.avatar_url) ? owner.avatar_url : null,
      photos: photos.flatMap((p) => {
        const src = typeof p.path === "string" ? photoUrl(url, p.path) : null;
        return src ? [{ src, width: num(p.width), height: num(p.height), takenAt: text(p.taken_at, 40) }] : [];
      }),
    };
  } catch {
    return null;
  }
}
