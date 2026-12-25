// Stránky o jednotlivých věcech, které Vandr umí. Každá odpovídá na jednu otázku, kterou lidé
// hledají, a poradí i tomu, kdo si appku nestáhne. Šablona je jedna, liší se jen texty.

export type Feature = {
  slug: string;
  nav: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  /** Otázka, kterou lidé hledají, a odpověď ve dvou větách. Vyhledávače a AI ji citují celou. */
  answer: { q: string; a: string };
  screen: string;
  alt: string;
  before: { title: string; text: string };
  steps: { title: string; items: { title: string; text: string }[] };
  second?: { screen: string; alt: string; title: string; text: string };
  tips: { title: string; items: { title: string; text: string }[] };
  faq: { q: string; a: string }[];
  related: string[];
};

export const features: Feature[] = [
  {
    slug: "planovani-cest-s-prateli",
    nav: "Plánování cesty",
    title: "Plánování cest s přáteli: aplikace zdarma | Vandr",
    description:
      "Jak naplánovat dovolenou s kamarády bez Excelu a stovek zpráv: hlasování o termínu, plán po dnech, letenky i místa v jedné appce. Zdarma.",
    h1: "Naplánuj cestu s partou. Bez Excelu.",
    lead: "Vandr drží termín, dopravu, letenky, místa i ankety v jedné skupině. Všichni vidí to samé a nikdo se neptá „a kdy že to jedeme?“.",
    answer: {
      q: "Jak naplánovat dovolenou s kamarády?",
      a: "Nejdřív se domluvte na termínu, pak na rozpočtu a teprve potom na zemi. Vandr k tomu dá partě ankety, společný plán po dnech i místo na letenky. Zdarma.",
    },
    screen: "souhrn",
    alt: "Vandr: plán cesty do Gruzie s termínem, dopravou, místy a hlasováním",
    before: {
      title: "Proč se to vždycky zasekne",
      text: "Pět lidí, pět kalendářů a jeden chat, kde důležitá zpráva zmizí pod třiceti dalšími. Cestu pak táhne jeden člověk a příště už se mu nechce.",
    },
    steps: {
      title: "Takhle to jde ve Vandru",
      items: [
        { title: "Založ cestu", text: "Stačí název. Zemi, termín a zbytek doplníte postupně." },
        { title: "Pozvi partu odkazem", text: "Pošli ho kamkoli, třeba do starého chatu, kde to celé stojí." },
        { title: "Nechte rozhodnout anketu", text: "Kdy, kam, autem, nebo vlakem. Výsledek se zapíše rovnou do plánu." },
        { title: "Naházejte tam místa", text: "Svoje nápady, hidden gems z mapy i tip z Instagramu nebo TikToku přes Sdílet." },
        { title: "Nech si navrhnout rozvrh", text: "Vandr dá blízká místa do jednoho dne a seřadí je po nejkratší trase." },
      ],
    },
    second: {
      screen: "rozvrh",
      alt: "Vandr: návrh rozvrhu na tři dny s časy a přejezdy mezi místy",
      title: "Rozvrh, který se dá stihnout.",
      text: "Vybereš tempo: volně, normálně, nebo nabitě. Vandr spočítá přejezdy a ukáže, kolik času vám zbude. Hotový plán si uložíš do PDF.",
    },
    tips: {
      title: "Pět věcí, které partě ušetří nervy",
      items: [
        { title: "Nejdřív termín, pak země", text: "Kam pojedete, se dohodnete rychle. Kdy, to je ten problém. Začněte jím." },
        { title: "Dejte anketě konec", text: "„Hlasujeme do neděle“ funguje líp než „dejte vědět“." },
        { title: "Řekněte si rozpočet nahlas", text: "Kdo chce hostel a kdo hotel, to je lepší vědět před letenkami." },
        { title: "Jeden člověk, jeden úkol", text: "Letenky Petr, auto Klára, pojištění každý svoje." },
        { title: "Dvě velké věci na den", text: "Zbytek dne se zaplní sám. Fakt." },
      ],
    },
    faq: [
      { q: "Kolik lidí může být v jedné cestě?", a: "Klidně celá parta i s rodinou. Kdo jede, vidí plán a výdaje. Kdo jen sleduje, vidí chat a fotky pro všechny." },
      { q: "Dá se plán vytisknout?", a: "Jo. Itinerář uložíš do PDF a máš ho i pro ty, kdo appku nechtějí." },
      { q: "Je Vandr zdarma?", a: "Je. A bez reklam." },
    ],
    related: ["rozdeleni-vydaju", "hidden-gems", "doklady-na-cesty"],
  },
  {
    slug: "rozdeleni-vydaju",
    nav: "Výdaje",
    title: "Rozdělení výdajů na dovolené: kdo komu dluží | Vandr",
    description:
      "Aplikace na rozdělení výdajů na cestě s přáteli. Zapíšeš útratu v jakékoli měně a Vandr spočítá, kdo komu kolik pošle. Zdarma a česky.",
    h1: "Kdo komu dluží? Neřeš. Vandr to ví.",
    lead: "Zapisujte útraty v jakékoli měně a na konci cesty uvidíte, kdo komu kolik pošle. Bez kalkulačky a bez trapných připomínek.",
    answer: {
      q: "Jak rozdělit výdaje na dovolené?",
      a: "Zapisujte každou útratu hned: kdo platil, kolik a koho se týká. Na konci se dluhy proti sobě odečtou a stačí pár převodů. Vandr to spočítá za vás.",
    },
    screen: "vydaje",
    alt: "Vandr: bilance výdajů v korunách a eurech a seznam, kdo komu dluží",
    before: {
      title: "Dvě stovky a rok ticha",
      text: "Jeden platí benzín, druhý večeři, třetí chatu. Po týdnu si nikdo nic nepamatuje a zeptat se je divné. Tak to někdo prostě zatáhne a mrzí ho to do Vánoc.",
    },
    steps: {
      title: "Zabere to deset vteřin",
      items: [
        { title: "Zapiš, co se platilo", text: "Částka, měna, kdo platil. Můžeš přidat fotku účtenky." },
        { title: "Vyber, koho se to týká", text: "Kdo neměl pizzu, neplatí pizzu." },
        { title: "Koukni na bilanci", text: "Každý vidí, jestli dostane, nebo dluží." },
        { title: "Vyrovnejte se", text: "Vandr navrhne co nejmíň převodů. Kdo zaplatil, odklikne to." },
      ],
    },
    tips: {
      title: "Jak dělit peníze a zůstat kamarádi",
      items: [
        { title: "Zapisuj hned", text: "U pokladny je to deset vteřin. Doma je to detektivka." },
        { title: "Domluvte se předem na jídle", text: "Dělit rovným dílem, nebo každý svoje? Obojí je v pohodě, když to víte dopředu." },
        { title: "Zálohy piš taky", text: "Ubytování zaplacené v lednu se v srpnu snadno zapomene." },
        { title: "Vyrovnejte se do týdne", text: "Čím déle to visí, tím hůř se o tom mluví." },
      ],
    },
    faq: [
      { q: "Umí Vandr víc měn najednou?", a: "Umí. Každou útratu zapíšeš v měně, ve které se platilo. Celkem si můžeš nechat přepočítat, vyrovnání běží v původních měnách." },
      { q: "Uvidí výdaje i rodina, která cestu sleduje?", a: "Ne. Výdaje vidí jen ti, kdo jedou." },
      { q: "Posílá Vandr peníze?", a: "Ne. Spočítá, kdo komu kolik. Peníze si pošlete, jak jste zvyklí." },
    ],
    related: ["planovani-cest-s-prateli", "doklady-na-cesty", "sdileni-fotek-z-dovolene"],
  },
  {
    slug: "doklady-na-cesty",
    nav: "Doklady",
    title: "Doklady a letenky v mobilu na cesty: trezor | Vandr",
    description:
      "Pas, letenky a pojištění v jednom zamčeném trezoru. Pro případ nouze je nasdílíš partě, se kterou jedeš. Zdarma v aplikaci Vandr.",
    h1: "Pas, letenky, pojištění. V jednom trezoru.",
    lead: "Nahraješ doklady do Vandru a máš je v telefonu pod zámkem. A když se něco stane, může je za tebe vytáhnout parta.",
    answer: {
      q: "Jaké doklady si vzít na cestu?",
      a: "Pas nebo občanku, cestovní pojištění, kartičku pojištěnce a letenky. Originály měj u sebe a kopie v telefonu pod zámkem, třeba v trezoru Vandru.",
    },
    screen: "trezor",
    alt: "Vandr: trezor s letenkou, pasem a cestovním pojištěním",
    before: {
      title: "Tohle nechceš řešit až na místě",
      text: "Kámoš leží v nemocnici a sestřička chce číslo pojistky. Tu má v mobilu, mobil je zamčený a on zrovna nemluví. V tu chvíli je pozdě se ptát, kde to má.",
    },
    steps: {
      title: "Nastavíš to jednou",
      items: [
        { title: "Nahraj doklady", text: "PDF ze souborů, fotku z galerie, nebo je rovnou vyfoť." },
        { title: "Doplň platnost", text: "Letenky se můžou týden po cestě samy smazat." },
        { title: "Zapni Pro nouzi", text: "U cesty vybereš, které doklady smí vidět parta. Ostatní zůstanou jen tvoje." },
        { title: "Po cestě vypni", text: "Jedno ťuknutí a parta už je nevidí." },
      ],
    },
    second: {
      screen: "nouze",
      alt: "Vandr: přepínač Pro nouzi a výběr dokladů, které uvidí parta",
      title: "Pro nouzi, ne pro každého.",
      text: "Doklady vidí jen ti, kdo s tebou fakt jedou. Rodina, která cestu sleduje, ne. A bez tvého zapnutí je nevidí vůbec nikdo.",
    },
    tips: {
      title: "Co mít s sebou v trezoru",
      items: [
        { title: "Pas nebo občanku", text: "Fotka ti na hranicích nepomůže, ale při ztrátě ti na ambasádě ušetří čas." },
        { title: "Cestovní pojištění", text: "Hlavně číslo smlouvy a telefon na asistenční službu." },
        { title: "Kartičku pojištěnce", text: "Modrá kartička od pojišťovny platí v celé EU. Cestovní pojištění ale nenahradí." },
        { title: "Letenky a ubytování", text: "Na letišti se pak nehledá v mailu bez signálu." },
      ],
    },
    faq: [
      { q: "Kdo moje doklady uvidí?", a: "Jen ty. Parta až ve chvíli, kdy u cesty zapneš Pro nouzi, a jen ty doklady, které vybereš." },
      { q: "Jak je trezor chráněný?", a: "Otevírá se zámkem tvého telefonu a soubory leží v soukromém úložišti bez veřejného odkazu. Když telefon zámek nemá, nastav si ho." },
      { q: "Nahradí to originály?", a: "Ne. Pas a občanku měj vždycky u sebe. Trezor je záloha, když se něco ztratí nebo pokazí." },
    ],
    related: ["planovani-cest-s-prateli", "rozdeleni-vydaju", "sdileni-fotek-z-dovolene"],
  },
  {
    slug: "sdileni-fotek-z-dovolene",
    nav: "Fotky",
    title: "Sdílení fotek z dovolené v plné kvalitě | Vandr",
    description:
      "Fotky z cesty chodí partě samy a v plné kvalitě, mezi Androidem i iPhonem. Konec posílání po jedné. Aplikace Vandr je zdarma.",
    h1: "Fotky z cesty má celá parta. Samy od sebe.",
    lead: "Zapneš sdílení a fotky z cesty se objeví ve skupině. Co vyfotil kámoš, máš v mobilu i ty, a v plné kvalitě.",
    answer: {
      q: "Jak sdílet fotky z dovolené v plné kvalitě?",
      a: "Neposílej je po jedné přes chat, ten je většinou zmenší. Vezmi si na to appku, která umí poslat originály. Ve Vandru se fotky z cesty objeví partě samy.",
    },
    screen: "fotky",
    alt: "Vandr: fotky z cesty po Albánii na jednom místě",
    before: {
      title: "„Pošlu ti to večer.“",
      text: "Nepošle. A když jo, tak čtyři rozmazané kousky přes chat, který z nich udělal pohlednici z roku 2004.",
    },
    steps: {
      title: "Jak to běží",
      items: [
        { title: "Vyrazte", text: "Vandr pozná, které fotky vznikly na cestě." },
        { title: "Řekni ano, nebo ne", text: "Než cokoli odejde, appka se tě jednou zeptá. Bez souhlasu neposílá nic." },
        { title: "Foť", text: "Fotky chodí do skupiny s odstupem aspoň tří hodin. Máš čas smazat tu s pusou plnou burku." },
        { title: "Stáhni si, co chceš", text: "V plné kvalitě, jednu nebo všechny." },
      ],
    },
    tips: {
      title: "Ať z fotek něco zbude",
      items: [
        { title: "Zapni polohu u foťáku", text: "Bez ní nikdo nepozná, kde ta zátoka byla. Ani ty." },
        { title: "Večer promaž", text: "Pět minut denně, nebo tři hodiny doma." },
        { title: "Foť i lidi", text: "Za deset let tě bude zajímat Petr, ne katedrála." },
        { title: "Nech aspoň jeden mobil v kapse", text: "Někdo by na ten západ slunce měl i koukat." },
      ],
    },
    faq: [
      { q: "Uvidí fotky i rodina?", a: "Ano, fotky, které se sdílí samy, vidí celá skupina, i ti, kdo cestu jen sledují. Když nechceš, automatické sdílení vypni a posílej je partě ručně." },
      { q: "Zmenšuje Vandr fotky?", a: "V appce vidíš rychlý náhled. Originál si parta stáhne v plné kvalitě z telefonu toho, kdo fotil." },
      { q: "Bere si appka celou moji galerii?", a: "Ne. Posílá jen fotky z probíhající cesty, a jen když jí to dovolíš." },
    ],
    related: ["cestovni-denik", "planovani-cest-s-prateli", "mapa-navstivenych-zemi"],
  },
  {
    slug: "cestovni-denik",
    nav: "Reporty z cest",
    title: "Cestovní deník z fotek, který se složí sám | Vandr",
    description:
      "Cestovní deník v mobilu bez psaní: Vandr z fotek složí report s trasou, kilometry a místy. Rodina ho uvidí i bez appky. Zdarma.",
    h1: "Cestovní deník, který nemusíš psát.",
    lead: "Cestou pošleš pár fotek a dvě věty. Po návratu z toho Vandr složí report s trasou, kilometry a tím nejlepším, co jste nafotili.",
    answer: {
      q: "Jak si vést cestovní deník v mobilu?",
      a: "Stačí pár fotek a jedna věta denně. Vandr si k nim drží datum a místo, nakreslí trasu a po návratu z toho složí report.",
    },
    screen: "report",
    alt: "Vandr: report Kavkaz nočními vlaky, 2 země, 7 dní, 498 kilometrů",
    before: {
      title: "Sešit z letiště má dvě popsané stránky",
      text: "Každý začne psát deník. Skoro nikdo ho nedopíše. Fotky zůstanou v galerii mezi účtenkami a za rok nevíš, jak se jmenovala ta vesnice.",
    },
    steps: {
      title: "Od večerní zprávy k reportu",
      items: [
        { title: "Večer pošli pár fotek", text: "Partě i těm doma. Stačí pár slov, Vandr si drží datum a místo." },
        { title: "Trasa se kreslí sama", text: "Z fotek, a když dovolíš, i z polohy telefonu." },
        { title: "Doma cestu ukonči", text: "Vandr vybere nejlepší fotky a texty. Projdeš je a vyhodíš, co nechceš." },
        { title: "Rozhodni, kdo ho uvidí", text: "Jen ty, přátelé, nebo všichni. Kdykoli to změníš." },
      ],
    },
    second: {
      screen: "kontrola",
      alt: "Vandr: kontrola reportu, výběr fotek a nastavení, kdo ho uvidí",
      title: "Staré cesty? Ty taky.",
      text: "Vandr projde galerii v telefonu, najde v ní minulé cesty a připraví z nich reporty. Deset let zpátky za jeden večer.",
    },
    tips: {
      title: "Co si zapsat, než to zapomeneš",
      items: [
        { title: "Jména", text: "Řidiče, hostelu, psa. Bez nich je to jen „ten pán“." },
        { title: "Ceny", text: "Za pět let ti nikdo neuvěří, že to stálo tři eura." },
        { title: "Co se pokazilo", text: "Z ujetého vlaku je nejlepší historka celé cesty." },
        { title: "Jednu větu denně", text: "Víc nepotřebuješ. Zbytek řeknou fotky." },
      ],
    },
    faq: [
      { q: "Musí mít rodina Vandr, aby cestu viděla?", a: "Nemusí. Pošleš jí odkaz a cestu otevře v prohlížeči, bez registrace. Odkaz jde kdykoli zrušit." },
      { q: "Je report veřejný?", a: "Jen když chceš. Vybereš si jen ty, přátelé, nebo všichni." },
      { q: "Dá se report dát na Instagram?", a: "Jo. Vandr z něj udělá obrázek na příspěvek i na story." },
    ],
    related: ["sdileni-fotek-z-dovolene", "mapa-navstivenych-zemi", "planovani-cest-s-prateli"],
  },
  {
    slug: "hidden-gems",
    nav: "Hidden gems",
    title: "Hidden gems: skrytá místa mimo davy | Vandr",
    description:
      "Místa, která nenajdeš v průvodci: hidden gems od přátel, jejich přátel a od nás na jedné mapě. Turistické pasti lidé sami vyřadí. Zdarma.",
    h1: "Nejlepší místo nenajdeš v průvodci.",
    lead: "Najdeš ho u člověka, který tam byl. Ve Vandru máš na mapě tipy od přátel, jejich přátel i od nás a do plánu je hodíš jedním ťuknutím.",
    answer: {
      q: "Co je hidden gem a jak ho najít?",
      a: "Hidden gem je místo nebo akce, kam můžeš zajít a kde nestojí davy. Najdeš ho přes lidi, co tam fakt byli. Ve Vandru máš jejich tipy na mapě.",
    },
    screen: "mapa",
    alt: "Vandr: mapa Evropy s tipy podle kategorií dobrodružství, relax, příroda, památky a jídlo",
    before: {
      title: "Top 10 zná každý. V tom je ten problém.",
      text: "Všichni čtou stejný seznam, stojí stejnou frontu a mají stejnou fotku. Přitom dvě ulice vedle je hospoda, kde vaří babička a nemá ani ceduli.",
    },
    steps: {
      title: "Jak na mapě vzniká poklad",
      items: [
        { title: "Někdo tam byl", text: "Přidá fotku, místo a radu, jak se tam dostat." },
        { title: "Ostatní dají gem", text: "Funguje to jako lajk, jen víc nóbl." },
        { title: "Pasti vypadnou", text: "Když lidi místo označí jako turistické, přestane být hidden gem." },
        { title: "Ty ho dáš do plánu", text: "Jedním ťuknutím. Parta ho hned vidí." },
      ],
    },
    second: {
      screen: "gem",
      alt: "Vandr: hidden gem Gergeti v Gruzii s fotkou a radou, jak se tam dostat",
      title: "S radou, ne s reklamou.",
      text: "„Na Gergeti pěšky hodinu a půl. V 7 ráno tam nikdo není.“ Přesně tohle chceš vědět. Kdy jít, jak se tam dostat a kolik to stojí.",
    },
    tips: {
      title: "Jak najít místo bez davů i bez appky",
      items: [
        { title: "Vstaň", text: "V sedm ráno je hidden gem skoro všechno." },
        { title: "Jdi o dvě ulice dál", text: "Od náměstí stačí kousek a ceny jsou poloviční." },
        { title: "Ptej se, kde jí řidič autobusu", text: "Ne kde je „hezká restaurace“." },
        { title: "Vystup o zastávku dřív", text: "Konečnou zná každý." },
      ],
    },
    faq: [
      { q: "Kdo tipy píše?", a: "Lidi na Vandru a my. U každého místa vidíš, od koho je." },
      { q: "Můžu si tip nechat pro přátele?", a: "Můžeš. Když máš soukromý profil, tvoje místa vidí jen přátelé." },
      { q: "Co když se místo provalí?", a: "Lidi ho označí jako turistické a z nabídky hidden gems zmizí. Tobě zásluha zůstane." },
    ],
    related: ["planovani-cest-s-prateli", "cestovni-denik", "mapa-navstivenych-zemi"],
  },
];

export const featureBySlug = (slug: string) => features.find((f) => f.slug === slug);
