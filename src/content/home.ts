// Texty úvodní stránky. Tykáme, píšeme krátce, začínáme problémem. Bez emoji a bez dlouhých pomlček.
// "Ty" je člověk na webu, "vy" je parta.

export const home = {
  title: "Vandr: aplikace na cestování s partou, zdarma",
  description:
    "Plán cesty, letenky, doklady, výdaje, fotky i mapa míst v jedné české appce. Založ cestu, pozvi partu a jeďte. Zdarma a bez reklam.",

  hero: {
    title: "Svět je velký. S partou je lepší.",
    sub: "Vandr je česká aplikace na cestování. Plán, letenky, doklady, výdaje i fotky máte na jednom místě, ne v šesti appkách a třech chatech.",
    globeAlt: "Planeta z Vandru, na které svítí navštívené země",
    more: "Co všechno umí",
  },

  chaos: {
    title: "347 zpráv. 0 letenek.",
    text: "Každá parta to zná. Termín se řeší od ledna, někdo tvoří Excel, který nikdo neotevře, a letenky pořád nemá nikdo.",
    turn: "A pak někdo založil cestu ve Vandru.",
    chatName: "DOVOLENÁ 2027 konečně",
    chat: [
      { who: "Klára", text: "Tak co ten květen?" },
      { who: "Petr", text: "mně je to jedno" },
      { who: "Tomáš", text: "mně taky" },
      { who: "Klára", text: "Dobře. Tak 1. až 9.?" },
      { who: "Ondra", text: "to zrovna nemůžu" },
      { who: "Klára", text: "Koupil už někdo letenky?" },
    ],
    seen: "Přečteno všemi. Neodpověděl nikdo.",
  },

  // Kapitoly jedné cesty. `before` je to, co každý zná, `title` a `text` je, jak to řeší Vandr.
  parts: [
    {
      sign: "Před cestou",
      note: "Ještě sedíte doma",
      chapters: [
        {
          id: "plan",
          screen: "souhrn",
          alt: "Vandr: plán cesty do Gruzie s místem, termínem, dopravou a hlasováním party",
          before: "Loni jsme termín řešili tři týdny.",
          title: "Termín odklepnete hlasováním.",
          text: "Hoď do skupiny anketu: kdy, kam, čím. Výsledek se sám zapíše do plánu. Letenky, ubytování i nápady drží pohromadě a Vandr rozloží místa do dnů tak, abyste nejezdili sem a tam.",
          link: { href: "/planovani-cest-s-prateli", label: "Jak naplánovat cestu s partou" },
        },
        {
          id: "zeme",
          screen: "zeme",
          alt: "Vandr: karta Dobré vědět s kurzem měny, počasím, jazykem, vízy a bezpečností",
          before: "Víza, měna, počasí. Kdo to zjistí?",
          title: "O zemi víš to podstatné hned.",
          text: "Vybereš zemi a Vandr ti sám naservíruje kurz měny, víza, počasí, jazyk, bezpečnost i to, na co si dát pozor. Máme jich přes osmdesát.",
          link: { href: "/zeme", label: "Podívat se na svoji zemi" },
        },
        {
          id: "mapa",
          screen: "mapa",
          alt: "Vandr: mapa Evropy s hidden gems podle kategorií",
          before: "Top 10 míst z Googlu. A s tebou tam stojí celý autobus.",
          title: "Hidden gems od lidí, co tam fakt byli.",
          text: "Otevřeš mapu a vidíš místa, která za to stojí: od přátel, jejich přátel i od nás. Turistické pasti lidi sami vyřadí. Líbí? Jedním ťuknutím je to v plánu.",
          link: { href: "/hidden-gems", label: "Jak hidden gems fungují" },
        },
      ],
    },
    {
      sign: "Na cestě",
      note: "Den čtyři, signál jedna čárka",
      chapters: [
        {
          id: "vydaje",
          screen: "vydaje",
          alt: "Vandr: výdaje skupiny v korunách a eurech a přehled, kdo komu kolik pošle",
          before: "Kdo platil benzín? A kdo tu pizzu?",
          title: "Kdo komu dluží, počítá Vandr.",
          text: "Zapíšeš útratu, vybereš, koho se týká, a je to. Koruny, eura i lari. Na konci vidíte, kdo komu kolik pošle, a převodů je co nejmíň.",
          link: { href: "/rozdeleni-vydaju", label: "Jak rozdělit výdaje na dovolené" },
        },
        {
          id: "fotky",
          screen: "fotky",
          alt: "Vandr: společné fotky z cesty po Albánii",
          before: "„Pošleš mi ty fotky?“ „Jo, večer.“ Nepošle.",
          title: "Fotky od kámoše máš, než se zeptáš.",
          text: "Zapneš sdílení a fotky z cesty chodí do skupiny samy, s pár hodinami zpoždění. Chceš tu jednu v plné kvalitě? Stáhneš si ji z Vandru.",
          link: { href: "/sdileni-fotek-z-dovolene", label: "Jak sdílet fotky z dovolené" },
        },
        {
          id: "domu",
          screen: "skupina",
          alt: "Vandr: chat cesty po Albánii s trasou na mapě a zprávami od rodiny",
          before: "„Žiješ? Tři dny ses neozval.“ Máma.",
          title: "Večer pár fotek a doma mají klid.",
          text: "Rodina a kámoši jedou s vámi jako diváci. Vidí jen to, co pošleš všem, plán a výdaje ne. Kdo Vandr nemá, otevře si cestu odkazem v prohlížeči.",
          link: { href: "/cestovni-denik", label: "Jak vést cestovní deník" },
        },
      ],
    },
    {
      sign: "Po návratu",
      note: "Praní běží, stýská se ti",
      chapters: [
        {
          id: "report",
          screen: "report",
          alt: "Vandr: report z cesty Kavkaz nočními vlaky s fotkami, kilometry a trasou",
          before: "4 000 fotek v galerii. Neuvidí je nikdo.",
          title: "Report z cesty se složí sám.",
          text: "Vandr vybere to nejlepší, nakreslí trasu a spočítá kilometry. Ty ho jen projdeš a rozhodneš, kdo ho uvidí: jen ty, přátelé, nebo všichni.",
          link: { href: "/cestovni-denik", label: "Co všechno v reportu je" },
        },
      ],
    },
  ],

  // Vážná chvíle: samostatný tmavý blok uprostřed cesty.
  vault: {
    screen: "nouze",
    alt: "Vandr: dokumenty pro nouzi, letenka, pas a pojištění sdílené s partou",
    title: "Kámoš leží v nemocnici. Pojištění má v mobilu. Zamčeném.",
    text: "Proto má Vandr trezor. Pas, letenky a kartička pojištěnce jsou zamčené a vidíš je jen ty. Když pro cestu zapneš Pro nouzi, dostane se k nim i parta. Kdyby něco, vytáhnou je za tebe.",
    points: ["Vidí je jen ti, kdo s tebou jedou", "Vypneš to jedním ťuknutím", "Letenky se po cestě samy uklidí"],
    link: { href: "/doklady-na-cesty", label: "Jak mít doklady po ruce" },
  },

  planet: {
    title: "Kolik světa už máš za sebou?",
    text: "Zatoč planetou a ťukni na země, kde už máš zářez.",
    search: "Najdi zemi",
    empty: "Zatím nic. Začni třeba Českem.",
    ofWorld: "světa",
    tierLine: "Ve Vandru by to bylo",
    auto: "V appce to nenaklikáváš. Vandr projde galerii v telefonu a země pozná podle polohy fotek.",
    link: { href: "/mapa-navstivenych-zemi", label: "Otevřít velkou mapu" },
  },

  flex: {
    title: "A pak se můžeš flexit.",
    text: "Sto bodů za každou zemi, sedm úrovní od Turisty po Světoběžníka a odznaky i za noc na gauči u kámoše. Na konci roku ti Vandr složí Můj rok rovnou na story.",
    phones: [
      { screen: "odznaky", alt: "Vandr: odznaky za země, kontinenty a moře" },
      { screen: "profil", alt: "Vandr: profil s planetou, 19 zemí, 4 kontinenty a 18 odznaků" },
      { screen: "rok", alt: "Vandr: karta Můj rok 2026 se dny na cestách a novými zeměmi" },
    ],
  },

  swap: {
    title: "Jedna appka místo šesti.",
    rows: [
      { old: "Skupinový chat, kde se všechno ztratí", now: "Chat a ankety" },
      { old: "Excel s plánem", now: "Plán po dnech i v PDF" },
      { old: "Appka na dluhy", now: "Výdaje a vyrovnání" },
      { old: "Letenky někde v mailu", now: "Trezor na doklady" },
      { old: "Sdílené album, kam nikdo nic nedal", now: "Fotky, co chodí samy" },
      { old: "Stírací mapa na zdi", now: "Tvoje planeta" },
    ],
  },

  story: {
    title: "Vzniklo to na Balkáně.",
    paragraphs: [
      "Jeli jsme s kamarádkou na Balkán a založili skupinu, kam jsme přidali všechny: moji rodinu, její rodinu, kamarády.",
      "Každý večer jsme vybrali fotky z celého dne a ke každé napsali pár slov. Doma to hltali, radili nám a těšili se na další večer.",
      "Vandr dělá tohle pro každého. A k tomu cestu naplánuje, pohlídá peníze a schová doklady.",
    ],
    place: "Kotor, Černá Hora",
    bubbles: [
      { who: "My", text: "Den 4. Kotor ráno bez lidí, pak 1 350 schodů na pevnost. Nohy nic, výhled všechno." },
      { who: "Máma", text: "Krása! A jedli jste něco pořádného?" },
    ],
  },

  faq: {
    title: "Na co se lidi ptají",
    items: [
      {
        q: "Co je Vandr?",
        a: "Česká aplikace na cestování s partou. Naplánujete v ní cestu, rozdělíte výdaje, máte po ruce doklady i fotky a po návratu se z cesty složí report.",
      },
      { q: "Kolik Vandr stojí?", a: "Nic. Stažení i používání je zdarma a bez reklam." },
      {
        q: "Musí mít Vandr celá parta?",
        a: "Kdo s tebou jede, ten ano, jinak neuvidí plán a výdaje. Rodina nemusí: pošleš jí odkaz a fotky z cesty uvidí v prohlížeči.",
      },
      {
        q: "Kdo uvidí moje fotky?",
        a: "Jen lidi, které do cesty přizveš, a ti, komu pošleš odkaz. Report je na profilu, až ho zveřejníš, a vybereš si, jestli pro přátele, nebo pro všechny.",
      },
      {
        q: "Jsou doklady v trezoru v bezpečí?",
        a: "Trezor se odemyká zámkem telefonu a soubory nemají veřejný odkaz. Parta je uvidí, jen když u cesty sám zapneš Pro nouzi, a jen ty, které vybereš.",
      },
      {
        q: "Musím sdílet polohu?",
        a: "Ne. Hodí se, protože z ní Vandr kreslí trasu cesty. Funguje ale i bez ní.",
      },
      {
        q: "Funguje Vandr na iPhonu?",
        a: "Na Androidu ho stáhneš z Google Play. Verze pro iPhone čeká na schválení u Applu: nech nám e-mail a napíšeme ti, až bude v App Storu.",
      },
    ],
  },

  final: {
    title: "Kam jedete příště?",
    text: "Založ cestu a pozvi partu. Zabere to míň než čekat na kafe na letišti.",
  },
};
