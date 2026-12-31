import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Brand";
import { ConsentSettings } from "@/components/ClarityConsent";
import { site } from "@/lib/config";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Zásady ochrany osobních údajů · Vandr",
  description:
    "Jak Vandr zachází s e-mailem na waiting listu pro iPhone a s údaji v aplikaci.",
  path: "/zasady-ochrany-osobnich-udaju",
});

// Návrh textu. Před spuštěním nechat zkontrolovat právníkem (viz README).
export default function PrivacyPage() {
  const c = site.controller;
  return (
    <main className="doc">
      <div className="doc-in">
        <Link href="/" className="doc-home" aria-label="Zpět na vandr.world">
          <Logo id="cat-doc" />
        </Link>
        <h1>Zásady ochrany osobních údajů</h1>
        <p className="doc-meta">Platné od 31. 12. 2026</p>

        <h2>Kdo tvoje údaje zpracovává</h2>
        <p>
          Správce: <b>{c.name}</b>
          {c.id && <>, IČO {c.id}</>}
          {c.address && <>, {c.address}</>}. Kontakt:{" "}
          <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
        </p>

        <h2>Waiting list pro iPhone: co ukládáme a proč</h2>
        <ul>
          <li>
            <b>E-mail</b>: hned po zápisu ti pošleme jeden uvítací e-mail a pak
            už jen zprávu, až bude Vandr v App Storu. Když
            zadáš e-mail, který už na seznamu je, pošleme uvítací e-mail znovu
            (nejvýš jednou za hodinu). K ničemu jinému ho nepoužijeme.
          </li>
          <li>
            <b>Pozvánkový kód a kdo tě pozval</b>: abychom věděli, kdo koho
            přivedl (u zápisů z dřívějška i kvůli pořadí a odměnám).
          </li>
          <li>
            <b>Odkud přicházíš (UTM parametry odkazu) a typ zařízení (iPhone,
            Android, počítač)</b>: abychom věděli, které video funguje a kolik
            lidí čeká na iPhone. Nejde o osobní profil.
          </li>
          <li>
            <b>Odpověď „Kam jedeš příště?“</b>: jen pokud ji vyplníš. Pomáhá nám
            s obsahem.
          </li>
          <li>
            <b>Otisk IP adresy</b>: jednosměrný otisk, ne samotná adresa. Chrání
            před spamem a před zneužitím pozvánek (třeba když by si někdo zval
            sám sebe). Záznamy o pokusech mažeme do 24&nbsp;hodin, otisk u zápisu po
            30&nbsp;dnech.
          </li>
        </ul>

        <h2>Právní základ</h2>
        <p>
          E-mail, pozvánky, UTM a odpověď zpracováváme na základě tvého
          souhlasu, který dáváš zapsáním e-mailu. Můžeš ho kdykoli odvolat
          odkazem v každém e-mailu nebo napsáním na {site.contactEmail}. Otisk
          IP adresy zpracováváme z oprávněného zájmu na ochraně webu před
          zneužitím.
        </p>
        <p>Zapsat se můžeš, jen když je ti aspoň 15&nbsp;let.</p>

        <h2>Jak dlouho</h2>
        <p>
          Do vydání Vandru v App Storu a nejdéle 6&nbsp;měsíců po něm, pak údaje
          smažeme.
          Odhlášením se tvůj záznam smaže hned a celý (e-mail, pořadí, kód i
          odpověď). Kamarádi, kteří se zapsali přes tvůj odkaz, na seznamu
          zůstanou.
        </p>

        <h2>Kdo nám pomáhá</h2>
        <ul>
          <li>Supabase (databáze, přihlášení a úložiště souborů aplikace)</li>
          <li>
            Vercel (provoz webu a anonymní měření návštěvnosti bez cookies)
          </li>
          <li>Resend (odeslání e-mailu)</li>
          <li>Google Firebase (doručení oznámení na telefon s Androidem)</li>
          <li>
            Microsoft Clarity (záznam průchodu webem, jen když s tím souhlasíš)
          </li>
        </ul>
        <p>
          Vercel, Resend, Google a Microsoft sídlí v USA, takže se údaje mohou dostat i
          tam. Předání je chráněné rámcem EU-USA Data Privacy Framework,
          případně standardními smluvními doložkami (SCC) schválenými Evropskou
          komisí.
        </p>
        <p>Údaje nikomu neprodáváme a nepoužíváme k reklamě.</p>

        <h2 id="cookies">Cookies a úložiště v prohlížeči</h2>
        <ul>
          <li>
            <b>Microsoft Clarity</b> (cookies _clck a _clsk a cookies
            Microsoftu): jen po tvém souhlasu. Nahrává kliknutí a posouvání po
            stránce, abychom web zlepšili.
          </li>
          <li>
            <b>Úložiště prohlížeče</b>: tvoje volba u Clarity, kód pozvánky a
            značka návštěvy během jedné relace. Nikam se neposílá kromě kódu
            pozvánky při zápisu.
          </li>
        </ul>
        {process.env.NEXT_PUBLIC_CLARITY_ID && (
          <p>
            Souhlas s Clarity můžeš kdykoli změnit nebo odvolat:{" "}
            <ConsentSettings className="link-btn" />
          </p>
        )}

        <h2>Aplikace Vandr</h2>
        <p>
          V aplikaci zpracováváme jen to, co do ní vložíš nebo k čemu jí dáš
          přístup, a jen kvůli tomu, aby fungovala. Měříme i to, jak ji používáš,
          a jde to vypnout.
        </p>
        <ul>
          <li>
            <b>Účet</b>: e-mail, heslo (jen jako otisk, ne čitelně), jméno,
            uživatelské jméno, profilová fotka, krátký popis a domovská země.
          </li>
          <li>
            <b>Obsah</b>: zprávy, fotky a texty ve skupinách cest, reakce,
            hlasování, plány cest, výdaje skupiny, reporty, hidden gems a
            recenze, navštívené a vysněné země.
          </li>
          <li>
            <b>Poloha</b>: jen když ji povolíš. Aplikace ji nabídne, ale
            nevyžaduje a funguje i bez ní. Ukládá se v přesnosti, kterou si
            zvolíš (přesný bod, město, nebo jen země). Trasu cesty zapisuje jen
            během cesty, kterou jedeš, a se zamčeným telefonem jen tehdy, když
            to výslovně povolíš. Záznam jde kdykoli vypnout v aplikaci v
            Soukromí.
          </li>
          <li>
            <b>Hledání cest ve fotkách</b>: jen když ho spustíš a povolíš přístup
            k fotkám. Aplikace pak projde celou galerii, nebo jen alba, která
            necháš zaškrtnutá. U fotek čte datum, místo pořízení a název
            souboru, a to jen v telefonu. K nám se nahraje až to, co potvrdíš:
            země, města, cesty a ke každé uložené cestě nejvýš 40 zmenšených
            fotek, které aplikace vybere, s datem a místem v přesnosti, kterou
            máš nastavenou. Další fotky se nahrají, jen když je přidáš.
          </li>
          <li>
            <b>Fotky z běžící cesty</b>: když jedeš na cestu ve skupině a
            aplikace má přístup k fotkám, jednou se tě zeptá, jestli má fotky z
            cest posílat do skupiny sama. Bez tvého souhlasu to nedělá. Když
            souhlasíš, hledá při otevření v galerii fotky vyfocené od začátku
            cesty (nejvýš 30&nbsp;dní zpátky) a zmenšené je pošle do skupiny,
            nejdřív 3&nbsp;hodiny po vyfocení, pokud čekání nepřeskočíš. S fotkou se
            pošle i datum pořízení a místo v přesnosti, kterou máš nastavenou.
            Uvidí je všichni ve skupině, i ti, kdo cestu jen sledují. Jednotlivé
            fotky můžeš odškrtnout a posílání u každé cesty zapnout nebo vypnout
            v sekci Fotky.
          </li>
          <li>
            <b>Fotky v plné kvalitě</b>: do skupiny se posílá zmenšená fotka.
            Originál zůstává v tvém telefonu. Do našeho úložiště se nahraje jen
            dočasně (14&nbsp;dní po odeslání, nebo 3&nbsp;dny po žádosti někoho z party) a
            pak se smaže. Originál může obsahovat datum a místo pořízení, proto
            ho vidí jen ti, kdo s tebou jedou. Sdílení originálů jde vypnout v
            Soukromí. Originály fotek, které jsi do skupiny poslal(a), si
            aplikace v telefonu najde sama, i na pozadí.
          </li>
          <li>
            <b>Kontakty</b>: jen když k nim povolíš přístup. Dokud ho nezrušíš v
            nastavení telefonu, aplikace je pak prochází i sama, aby ti ukázala
            lidi, které možná znáš. Telefon z e-mailů a čísel v kontaktech spočítá otisky
            a k nám pošle jen je, ne jména, čísla ani e-maily. Porovnáme je s
            účty na Vandru, ukážeme ti shody a otisky neukládáme. Stejně tě
            může najít ten, kdo má v kontaktech tvůj e-mail k účtu.
          </li>
          <li>
            <b>Telefonní číslo</b>: nepovinné. Když ho vyplníš, uložíme ho, aby
            tě podle něj našli přátelé. Ostatním ho neukážeme a můžeš ho kdykoli
            smazat.
          </li>
          <li>
            <b>Dokumenty na cesty</b>: letenky, doklady, pojištění a další
            soubory, které si nahraješ do trezoru, s názvem a platností. Jsou v
            soukromém úložišti bez veřejného odkazu a aplikace je ukáže po
            odemčení telefonu (když telefon zámek nemá, i bez něj). Vidíš je jen
            ty. Když u cesty zapneš Pro nouzi, uvidí je i ti, kdo s tebou jedou.
            Na začátku jsou vybrané všechny a můžeš je odškrtnout. Sdílení
            skončí, když ho vypneš nebo přestaneš na cestu jet. Fotky dokumentů
            ukládáme bez údajů o místě pořízení, PDF beze změny.
          </li>
          <li>
            <b>Diktování</b>: když ťukneš na mikrofon, hlas se převádí na text
            přímo v telefonu. Nahrávka se nikam neposílá ani neukládá a po
            přepsání zmizí. Jazykový model (asi 410&nbsp;MB) se jednou stáhne ze
            serveru Hugging Face, až na tvoje ťuknutí. Ten při stažení uvidí
            tvoji IP adresu, nic dalšího o tobě od nás nedostane. Mikrofon můžeš
            kdykoli vypnout v nastavení telefonu.
          </li>
          <li>
            <b>Srdíčka a výběr fotek</b>: aby aplikace vybírala do reportů lepší
            fotky, učí se z toho, co v jejím návrhu změníš, a ze srdíček u
            reportů. Fotky přitom hodnotí jen v telefonu. Na server jdou jen
            čísla, třeba jak moc máš rád barevné fotky nebo moře a kolik jich v
            reportu je. Z čísel všech lidí počítáme společný průměr a tvoje
            vlastní čísla nikomu neukazujeme. Srdíčko u reportu uvidí ti, kdo
            report můžou otevřít. Všechno zmizí se smazáním účtu.
          </li>
          <li>
            <b>Tvůj vkus</b>: aby ti aplikace nabízela země a místa, která tě
            budou bavit, počítá si v telefonu tvůj vkus z cest, navštívených a
            vysněných zemí, plánů, uložených a otevřených míst, gemů, odpovědí v
            plánovači a výběru fotek. Obsah zpráv, doklady, výdaje ani přesnou
            polohu k tomu nepoužívá. Zůstává v telefonu a v Soukromí ho uvidíš,
            vypneš i smažeš.
          </li>
          <li>
            <b>Oznámení na telefon</b>: když je povolíš, uložíme si adresu tvého
            telefonu, na kterou chodí. Doručuje je Firebase od Googlu, takže přes
            něj projde i text oznámení, třeba začátek zprávy. Vypneš je v
            Nastavení a po odhlášení nebo smazání účtu adresu smažeme.
          </li>
          <li>
            <b>Hlášení chyb</b>: když aplikace spadne nebo se něco nepovede,
            pošle nám sama druh chyby, její krátký popis, na jaké obrazovce se
            stala, verzi aplikace a systému a čas. Uložíme to k tvému účtu,
            abychom chybu našli a opravili. Obsah, který do Vandru dáváš, se
            neposílá a z popisu aplikace předem odstraní e-maily, odkazy a
            dlouhá čísla. Hlášení starší než 90&nbsp;dní mažeme. Když smažeš účet,
            zůstanou do té doby bez vazby na tebe.
          </li>
          <li>
            <b>Jak aplikaci používáš</b>: abychom našli chyby a místa, kde se
            aplikace zasekává, měříme, kdy a jak dlouho ji máš otevřenou, na
            jaké obrazovce, kam ťukáš a kam odcházíš, že píšeš nebo hledáš,
            kolik dat to stojí a z jakého odkazu byla aplikace nainstalovaná
            (třeba web nebo Instagram). Co píšeš, hledáš nebo komu, v tom není, stejně
            jako fotky a poloha. Měření vedeme pod číslem, ne pod jménem ani
            e-mailem. Je zapnuté od začátku a opíráme ho o oprávněný zájem na
            aplikaci, která funguje. Vypneš ho kdykoli v aplikaci v Soukromí.
            Tím se hned smaže všechno, co je s tebou spojené, a zůstanou jen
            celkové součty. Podrobnosti mažeme po 30&nbsp;dnech, denní součty u
            tvého účtu po 400&nbsp;dnech. I s vypnutým měřením počítáme to, kolik
            místa data lidí zabírají v průměru a jak je server vytížený.
          </li>
          <li>
            <b>Technické údaje</b>: přihlašovací údaje relace a záznamy serveru
            (čas a adresa požadavku), kvůli bezpečnosti. Aplikace neobsahuje
            reklamy ani reklamní a sledovací nástroje jiných firem.
          </li>
        </ul>

        <h2>Kdo co vidí</h2>
        <ul>
          <li>
            Profil, reporty a hidden gems vidí všichni, nebo jen přátelé, když
            máš profil nastavený jako soukromý.
          </li>
          <li>
            Ve skupině cesty vidí plán, hlasování, výdaje a zprávy pro partu jen
            ti, kdo jedou. Co pošleš všem, vidí i ti, kdo cestu sledují.
          </li>
          <li>Report z cesty se ukáže na profilu, až ho sám(a) zveřejníš.</li>
        </ul>

        <h2>Proč a jak dlouho</h2>
        <p>
          Údaje zpracováváme, abychom ti mohli poskytovat aplikaci (plnění
          smlouvy, tedy podmínek používání). Polohu a přístup k fotkám a
          kontaktům jen s tvým souhlasem v telefonu, který můžeš kdykoli vzít
          zpět. Používání aplikace měříme na základě oprávněného zájmu a můžeš to kdykoli vypnout v Soukromí. Údaje držíme, dokud máš účet. Dokument z trezoru smažeš kdykoli.
          Když u něj máš zapnuté mazání (u letenek a jízdenek s datem platnosti
          je zapnuté od začátku), 7&nbsp;dní po konci platnosti ho už nikdo neuvidí a
          soubor se smaže, až trezor příště otevřeš. Originály fotek nejvýš po dobu uvedenou výše,
          záznamy serveru nejvýš 90&nbsp;dní.
        </p>

        <h2>Smazání účtu</h2>
        <p>
          Účet i se všemi daty smažeš přímo v aplikaci v Nastavení, hned a
          nevratně. Jméno a e-mail si necháme ještě 30 dní, pak se samy smažou.
          Dál zůstane jen záznam, kdy byl účet smazaný a kolik v něm bylo věcí.
          Bez aplikace o smazání požádáš podle
          návodu na stránce{" "}
          <Link href="/smazani-uctu">Smazání účtu</Link>.
        </p>

        <h2>Tvoje práva</h2>
        <p>
          Můžeš chtít přístup ke svým údajům, jejich opravu, výmaz, omezení
          zpracování nebo přenos k jinému správci (přenositelnost). Proti
          zpracování z oprávněného zájmu můžeš vznést námitku. Souhlas můžeš
          kdykoli odvolat. Pokud nesouhlasíš s tím, jak s údaji zacházíme, můžeš
          podat stížnost u Úřadu pro ochranu osobních údajů (uoou.gov.cz).
        </p>

        <p className="doc-back">
          <Link href="/">Zpět na vandr.world</Link>
        </p>
      </div>
    </main>
  );
}
