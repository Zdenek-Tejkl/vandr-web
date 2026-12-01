import type { Metadata } from "next";
import { Invite } from "@/components/Invite";
import { copy } from "@/lib/copy";
import { inviteCodeFromPath } from "@/lib/invite";
import { inviteInfo } from "@/lib/inviteData";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ code: string }> };

// Pozvánky nejsou pro vyhledávače: jsou soukromé a každá je jiná. Náhled odkazu (WhatsApp,
// Messenger) ale mít musí, tudy pozvánka přichází. Proto i og:url s adresou pozvánky.
// Texty náhledu jsou obecné: název cesty ani jméno do náhledu nedáváme.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code: raw } = await params;
  const code = inviteCodeFromPath(raw);
  return pageMetadata({
    title: copy.invite.metaTitle,
    description: copy.invite.metaDescription,
    index: false,
    sharePath: code ? `/p/${code}` : undefined,
  });
}

export default async function InvitePage({ params }: Props) {
  const { code: raw } = await params;
  const code = inviteCodeFromPath(raw);
  const info = code ? await inviteInfo(code) : null;
  return <Invite code={code} info={info} />;
}
