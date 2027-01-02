import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Brand";
import { ConsentSettings } from "@/components/ClarityConsent";
import { site } from "@/lib/config";
import { enMetadata } from "@/lib/seo";

export const metadata: Metadata = enMetadata({
  title: "Privacy policy · Vandr",
  description: "How Vandr handles your data in the app and on this website.",
  path: "/en/privacy",
  cs: "/zasady-ochrany-osobnich-udaju",
});

// Překlad /zasady-ochrany-osobnich-udaju. Změna v českém textu patří i sem.
export default function PrivacyPageEn() {
  const c = site.controller;
  return (
    <main className="doc" lang="en">
      <div className="doc-in">
        <Link href="/en" className="doc-home" aria-label="Back to vandr.world">
          <Logo id="cat-doc" />
        </Link>
        <h1>Privacy policy</h1>
        <p className="doc-meta">
          Valid from 31 December 2026. Translated from{" "}
          <Link href="/zasady-ochrany-osobnich-udaju" hrefLang="cs">
            the Czech original
          </Link>
          .
        </p>

        <h2>Who processes your data</h2>
        <p>
          Controller: <b>{c.name}</b>
          {c.id && <>, company ID {c.id}</>}
          {c.address && <>, {c.address}</>}. Contact: <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
        </p>

        <h2>The Vandr app</h2>
        <p>
          In the app we process only what you put into it or give it access to, and only to make it work. We also measure
          how you use it, and you can turn that off.
        </p>
        <ul>
          <li>
            <b>Account</b>: e-mail, password (only as a hash, not readable), name, username, profile photo, short bio and
            home country.
          </li>
          <li>
            <b>Content</b>: messages, photos and texts in trip groups, reactions, polls, trip plans, group expenses,
            reports, hidden gems and reviews, visited countries and countries you want to visit.
          </li>
          <li>
            <b>Location</b>: only if you allow it. The app offers it but does not require it and works without it. It is
            stored with the precision you choose (exact point, city or country only). The route is recorded only during a
            trip you are on, and with the phone locked only if you explicitly allow it. You can turn recording off at any
            time in the app under Privacy.
          </li>
          <li>
            <b>Finding trips in your photos</b>: only if you start it and allow access to photos. The app then goes
            through the whole gallery, or only the albums you leave ticked. It reads the date, the place and the file name
            of photos, and only on your phone. Only what you confirm is uploaded to us: countries, cities, trips and, for
            each saved trip, at most 40 reduced photos picked by the app, with the date and the place in the precision you
            have set. More photos are uploaded only if you add them.
          </li>
          <li>
            <b>Photos from a trip in progress</b>: when you are on a group trip and the app has access to photos, it asks
            you once whether it should send trip photos to the group by itself. It does not do so without your consent. If
            you agree, when opened it looks in the gallery for photos taken since the start of the trip (at most 30 days
            back) and sends reduced copies to the group, no sooner than 3 hours after they were taken, unless you skip the
            wait. The date and the place in the precision you have set are sent with the photo. Everyone in the group sees
            them, including those who only follow the trip. You can untick single photos and turn sending on or off for
            each trip in the Photos section.
          </li>
          <li>
            <b>Photos in full quality</b>: a reduced photo is sent to the group. The original stays on your phone. It is
            uploaded to our storage only temporarily (14 days after sending, or 3 days after someone in the group asks for
            it) and then deleted. The original can contain the date and place it was taken, so only the people travelling
            with you can see it. You can turn off sharing of originals under Privacy. The app finds the originals of photos
            you sent to the group on your phone by itself, also in the background.
          </li>
          <li>
            <b>Contacts</b>: only if you allow access to them. Until you withdraw it in the phone settings, the app then
            goes through them by itself to show you people you may know. The phone computes hashes of the e-mails and
            numbers in your contacts and sends us only those, not names, numbers or e-mails. We compare them with accounts
            on Vandr, show you the matches and do not store the hashes. In the same way, someone who has your account
            e-mail in their contacts can find you.
          </li>
          <li>
            <b>Phone number</b>: optional. If you fill it in, we store it so that friends can find you by it. We do not
            show it to others and you can delete it at any time.
          </li>
          <li>
            <b>Travel documents</b>: tickets, identity documents, insurance and other files you upload to the vault, with
            their name and validity. They are in private storage with no public link, and the app shows them after you
            unlock the phone (if the phone has no lock, without it too). Only you can see them. If you turn on emergency
            sharing for a trip, the people travelling with you see them too. All of them are selected at first and you can
            untick them. Sharing ends when you turn it off or stop being on the trip. We store photos of documents without
            data on where they were taken, and PDFs unchanged.
          </li>
          <li>
            <b>Dictation</b>: when you tap the microphone, speech is turned into text directly on your phone. The recording
            is not sent or stored anywhere and disappears after transcription. The language model (about 410 MB) is
            downloaded once from Hugging Face, only when you tap to do so. Hugging Face sees your IP address during the
            download and gets nothing else about you from us. You can turn off the microphone at any time in the phone
            settings.
          </li>
          <li>
            <b>Hearts and photo selection</b>: to pick better photos for reports, the app learns from what you change in its
            suggestion and from hearts on reports. It rates photos only on your phone. Only numbers go to the server, such
            as how much you like colourful photos or the sea and how many of them are in the report. From everyone&apos;s
            numbers we compute a shared average, and we do not show your own numbers to anyone. A heart on a report is seen
            by those who can open the report. All of it is deleted with your account.
          </li>
          <li>
            <b>Your taste</b>: to suggest countries and places you will enjoy, the app works out your taste on your phone
            from trips, visited and wished-for countries, plans, saved and opened places, gems, answers in the planner and
            photo selection. It does not use the content of messages, documents, expenses or your exact location for this.
            It stays on your phone, and under Privacy you can see it, turn it off and delete it.
          </li>
          <li>
            <b>Phone notifications</b>: if you allow them, we store the address of your phone they are sent to. They are
            delivered by Google&apos;s Firebase, so the text of the notification, such as the beginning of a message, passes
            through it. You can turn them off in Settings, and we delete the address after you log out or delete your
            account.
          </li>
          <li>
            <b>Error reports</b>: when the app crashes or something fails, it sends us the type of error, a short
            description, the screen it happened on, the app and system version and the time. We store it with your account so
            that we can find and fix the error. The content you put into Vandr is not sent, and the app removes e-mails,
            links and long numbers from the description beforehand. We delete reports older than 90 days. If you delete your
            account, they remain until then with no link to you.
          </li>
          <li>
            <b>How you use the app</b>: to find errors and places where the app gets stuck, we measure when and for how long
            you have it open, on which screen, where you tap and where you leave, that you are typing or searching, how much
            data it uses and which link the app was installed from (such as the web or Instagram). It does not include what
            you type, what you search for or whom you write to, nor photos or location. We keep the measurements under a
            number, not under your name or e-mail. Measurement is on from the start and is based on our legitimate interest
            in an app that works. You can turn it off at any time in the app under Privacy. That immediately deletes
            everything linked to you, and only overall totals remain. We delete the details after 30 days and the daily
            totals for your account after 400 days. Even with measurement off, we count how much space people&apos;s data
            takes up on average and how busy the server is.
          </li>
          <li>
            <b>Technical data</b>: session login data and server logs (time and address of the request), for security. The
            app contains no ads and no advertising or tracking tools of other companies.
          </li>
        </ul>

        <h2>Who sees what</h2>
        <ul>
          <li>
            Your profile, reports and hidden gems are visible to everyone, or only to friends if your profile is set to
            private.
          </li>
          <li>
            In a trip group, the plan, polls, expenses and group messages are visible only to those who are travelling. What
            you send to everyone is also seen by those who follow the trip.
          </li>
          <li>A trip report appears on your profile only after you publish it.</li>
        </ul>

        <h2>Why and for how long</h2>
        <p>
          We process data to provide the app to you (performance of a contract, that is the terms of use). We use location
          and access to photos and contacts only with your consent given on the phone, which you can withdraw at any time. We
          measure the use of the app on the basis of legitimate interest, and you can turn that off at any time under
          Privacy. We keep data for as long as you have an account. You can delete a document from the vault at any time. If
          it has deletion turned on (for tickets with a validity date it is on from the start), nobody can see it from 7 days
          after the validity ends, and the file is deleted the next time you open the vault. Originals of photos are kept at
          most for the time stated above, server logs for at most 90 days.
        </p>

        <h2>Deleting your account</h2>
        <p>
          You can delete your account with all its data directly in the app in Settings, immediately and irreversibly. We keep
          your name and e-mail for another 30 days, then they are deleted automatically. After that only a record of when the
          account was deleted and how many items it contained remains. Without the app, write to{" "}
          <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> from the e-mail of your account. We will delete the
          account within 30 days and let you know.
        </p>

        <h2>The iPhone waiting list on the Czech website</h2>
        <ul>
          <li>
            <b>E-mail</b>: after you sign up we send you one welcome e-mail and then only a message when Vandr is in the App
            Store. If you enter an e-mail that is already on the list, we send the welcome e-mail again (at most once an
            hour). We do not use it for anything else.
          </li>
          <li>
            <b>Invitation code and who invited you</b>: to know who brought whom (for earlier sign-ups also because of the
            order and rewards).
          </li>
          <li>
            <b>Where you come from (UTM parameters of the link) and device type</b>: to know which video works and how many
            people are waiting for the iPhone version. It is not a personal profile.
          </li>
          <li>
            <b>Your answer to where you are going next</b>: only if you fill it in. It helps us with content.
          </li>
          <li>
            <b>Hash of your IP address</b>: a one-way hash, not the address itself. It protects against spam and misuse of
            invitations. We delete records of attempts within 24 hours and the hash stored with a sign-up after 30 days.
          </li>
        </ul>
        <p>
          We process the e-mail, invitations, UTM and the answer on the basis of the consent you give by signing up. You can
          withdraw it at any time through the link in every e-mail or by writing to {site.contactEmail}. We process the hash
          of the IP address on the basis of legitimate interest in protecting the website from misuse. You can sign up only if
          you are at least 15. We keep the data until Vandr is released in the App Store and for at most 6 months after that.
          Unsubscribing deletes your record immediately and completely. Friends who signed up through your link stay on the
          list.
        </p>

        <h2>Who helps us</h2>
        <ul>
          <li>Supabase (database, login and file storage of the app)</li>
          <li>Vercel (running the website and anonymous visit statistics without cookies)</li>
          <li>Resend (sending e-mail)</li>
          <li>Google Firebase (delivering notifications to Android phones)</li>
          <li>Microsoft Clarity (recording visits to the website, only if you agree)</li>
        </ul>
        <p>
          Vercel, Resend, Google and Microsoft are based in the USA, so data may get there too. The transfer is protected by
          the EU-US Data Privacy Framework or by standard contractual clauses (SCC) approved by the European Commission.
        </p>
        <p>We do not sell data to anyone and do not use it for advertising.</p>

        <h2 id="cookies">Cookies and browser storage</h2>
        <ul>
          <li>
            <b>Microsoft Clarity</b> (the _clck and _clsk cookies and Microsoft cookies): only with your consent. It records
            clicks and scrolling on the page so that we can improve the website.
          </li>
          <li>
            <b>Browser storage</b>: your Clarity choice, the invitation code and a mark of the visit during one session. It
            is not sent anywhere except the invitation code when you sign up.
          </li>
        </ul>
        {process.env.NEXT_PUBLIC_CLARITY_ID && (
          <p>
            You can change or withdraw your Clarity consent at any time:{" "}
            <ConsentSettings className="link-btn" label="Cookie settings" />
          </p>
        )}

        <h2>Your rights</h2>
        <p>
          You can ask for access to your data, its correction, deletion, restriction of processing or transfer to another
          controller (portability). You can object to processing based on legitimate interest. You can withdraw consent at any
          time. If you disagree with how we handle data, you can file a complaint with the Czech Office for Personal Data
          Protection (uoou.gov.cz) or with the authority in the country where you live.
        </p>

        <p className="doc-back">
          <Link href="/en">Back to vandr.world</Link>
        </p>
      </div>
    </main>
  );
}
