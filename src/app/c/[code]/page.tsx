import type { Metadata } from "next";
import { SharedTripPage } from "@/components/SharedTrip";
import { copy } from "@/lib/copy";
import { shareCodeFromPath } from "@/lib/tripShare";
import { sharedTrip } from "@/lib/tripShareData";

type Props = { params: Promise<{ code: string }> };

// Sdílené cesty nejsou pro vyhledávače: odkaz dostanou jen blízcí autora.
export const metadata: Metadata = {
  title: copy.trip.metaTitle,
  description: copy.trip.metaDescription,
  robots: { index: false, follow: false },
  openGraph: { title: copy.trip.metaTitle, description: copy.trip.metaDescription },
};

// Běžící cesta přibývá: stránka se pokaždé načte znovu.
export const dynamic = "force-dynamic";

export default async function TripSharePage({ params }: Props) {
  const { code: raw } = await params;
  const code = shareCodeFromPath(raw);
  const trip = code ? await sharedTrip(code) : null;
  return <SharedTripPage trip={trip} ok={code !== null} />;
}
