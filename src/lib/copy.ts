// Všechny texty webu na jednom místě (čeština, tykání, bez dlouhých pomlček).

export const copy = {
  title: "Vandr · Cestuj s partou. Od plánu po report.",
  description:
    "Naplánuj cestu s partou, najdi hidden gems od lidí, kterým věříš, a pošli blízkým odkaz, kde zrovna jsi. Starší cesty Vandr najde ve fotkách. Zdarma na Google Play, na iPhone chystáme.",

  hero: {
    main: "Cestuj s partou.",
    accent: "Od plánu po report.",
    sub: "Jedna skupina pro celou cestu. Spolu ji naplánujete, najdete hidden gems od kamarádů a blízcí sledují, kde zrovna jste. I bez appky.",
    alt: "Aplikace Vandr: souhrn plánované cesty a skupina cesty s trasou na mapě",
  },

  download: {
    primary: "Stáhnout zdarma",
    android: "Stáhnout na Google Play",
    googlePlay: "Google Play",
    appStore: "Stáhnout v App Store",
    top: "Stáhnout",
    topIos: "Nech e-mail",
    note: "Zdarma a bez reklam. Účet máš za minutu.",
    qrTitle: "Naskenuj telefonem",
    qrText: "Na Androidu tě pošle rovnou na Google Play.",
    qrAlt: "QR kód ke stažení aplikace Vandr",
    iphoneAsk: "Máš iPhone?",
    iphoneLink: "Máš iPhone? Nech nám e-mail.",
    // Majitel 26. 11. 2026: waiting list jen pro iPhone, věta doslova ze zadání.
    iphone: "Na iPhone chystáme. Nech nám e-mail, ozveme se.",
    iphoneNote: "Napíšeme ti jednou, až bude Vandr v App Storu. Žádný spam.",
    trademark: "Google Play a logo Google Play jsou ochranné známky společnosti Google LLC.",
  },

  invite: {
    metaTitle: "Pozvánka na cestu · Vandr",
    metaDescription:
      "Někdo tě zve do skupiny cesty na Vandru. Stáhni si aplikaci a přidej se.",
    eyebrow: "Pozvánka na cestu",
    titleNamed: "tě zve na cestu",
    titleGeneric: "Někdo tě zve na cestu.",
    titleTrip: "Pozvánka na cestu",
    sub: "Ve skupině na Vandru se cesta plánuje, hlasuje se, dělí se výdaje a sdílí fotky v plné kvalitě.",
    members: "Už tam je lidí:",
    expiredTitle: "Tahle pozvánka už neplatí.",
    expiredText: "Popros o nový odkaz. Vandr si mezitím můžeš stáhnout.",
    badTitle: "Tenhle odkaz nesedí.",
    badText: "Zkontroluj, jestli je celý. Vandr si mezitím můžeš stáhnout.",
    open: "Už Vandr mám: otevřít pozvánku",
    codeLabel: "Kód pozvánky",
    copy: "Kopírovat",
    copied: "Zkopírováno",
    stepsTitle: "Jak se přidat",
    steps: [
      "Stáhni si Vandr.",
      "Založ si účet, zabere to minutu.",
      "Otevři tenhle odkaz znovu, nebo v aplikaci zadej kód.",
    ],
    qrTitle: "Otevři to na telefonu",
    qrText: "Naskenuj kód a pozvánka se ti otevře v mobilu.",
    qrAlt: "QR kód s odkazem na pozvánku",
  },

  trip: {
    metaTitle: "Cesta na Vandru",
    metaDescription: "Fotky z cesty, které ti někdo blízký poslal přes Vandr.",
    eyebrow: "Cesta",
    eyebrowLive: "Právě na cestě",
    by: "od",
    goneTitle: "Tenhle odkaz už neplatí.",
    goneText: "Autor ho zrušil nebo cestu skryl. Popros o nový.",
    badTitle: "Tenhle odkaz nesedí.",
    badText: "Zkontroluj, jestli je celý.",
    errorTitle: "Cesta se teď nenačetla.",
    errorText: "Chyba je u nás. Zkus to za chvíli znovu.",
    emptyPhotos: "Fotky zatím nejsou. Zkus to za chvíli.",
    ctaTitle: "Chceš reagovat a mít to v telefonu?",
    ctaText: "Ve Vandru uvidíš nové fotky hned, můžeš komentovat a jednou jet taky.",
  },

  facts: [
    { n: "1", label: "skupina od nápadu po report" },
    { n: "12 000+", label: "hidden gems a tipů na místa" },
    { n: "0", label: "reklam" },
  ],

  story: {
    eyebrow: "Jak to začalo",
    title: "Balkán, jedna skupina a celá rodina u telefonu.",
    paragraphs: [
      "Jeli jsme s kamarádkou na Balkán. Založili jsme skupinu a přidali do ní všechny: moji rodinu, její rodinu, kamarády.",
      "Každý večer jsme si sedli, vybrali fotky z celého dne a ke každé napsali pár slov. Doma to všichni hltali, ptali se, radili a těšili se na další večer.",
      "Vandr dělá tohle pro každého. A k tomu pomůže cestu naplánovat a po návratu z ní udělá report na profil.",
    ],
    place: "Kotor, Černá Hora",
    reacts: "Viděla to celá rodina",
    bubbles: [
      {
        who: "My",
        text: "Den 4. Kotor ráno bez lidí, pak 1 350 schodů na pevnost. Nohy nic, výhled všechno.",
      },
      { who: "Máma", text: "Krása! A jedli jste něco pořádného?" },
      {
        who: "Tomáš",
        text: "Až budete v Budvě, zajděte k Jadranu. Ryba za pár eur.",
      },
    ],
  },

  // alt u obrazovek aplikace: popis obrázku pro čtečky a vyhledávače (co obrazovka ukazuje),
  // ne opakování nadpisu a textu vedle. Na stránce není vidět.
  pillars: {
    eyebrow: "Co Vandr umí",
    title: "Tři věci, kvůli kterým ho budeš mít v telefonu.",
    items: [
      {
        screen: "souhrn",
        alt: "Obrazovka aplikace Vandr: souhrn cesty do Gruzie s termínem, dopravou, místy, útratou a běžícím hlasováním",
        title: "Plánuj s partou. Chytře.",
        text: "O termínu i dopravě se hlasuje a výsledek se sám zapíše do plánu. Vandr rozdělí místa do dnů podle toho, co je blízko, a pohlídá, kdo komu kolik dluží.",
        points: [
          "Hlasování o termínu, dopravě i čemkoli",
          "Návrh rozvrhu po nejkratší trase",
          "Výdaje a vyrovnání v jakékoli měně",
          "Dobré vědět: víza, měna a počasí pro 80+ zemí",
        ],
      },
      {
        screen: "planovac",
        alt: "Obrazovka aplikace Vandr: plánovač s cestami a hidden gems od přátel na mapě",
        title: "Hidden gems od kamarádů.",
        text: "Místa, kam tě poslal kamarád, ne cestovka. Od přátel, jejich přátel a veřejná. Co je turistická past, lidé sami vyřadí.",
        points: [
          "Gemy místo lajků, recenze s fotkou",
          "Hlas Turistické vyřadí přeplněná místa",
          "Jedním ťuknutím do plánu cesty",
          "Z fotky z cesty uděláš hidden gem",
        ],
      },
      {
        screen: "skupina",
        alt: "Obrazovka aplikace Vandr: skupina cesty po Albánii s chatem, fotkami a trasou na mapě",
        title: "Blízcí vidí, kde jsi. Po návratu report.",
        text: "Pošli mámě odkaz a cestu uvidí v prohlížeči, bez appky a bez registrace. Fotky z cesty se ve skupině sdílí samy, trasa se kreslí sama. Po návratu Vandr vybere to nejlepší a report máš na profilu.",
        points: [
          "Odkaz pro blízké bez appky, kdykoli ho zrušíš",
          "Fotky v plné kvalitě mezi iPhonem a Androidem",
          "Report z cesty, story na Instagram i itinerář do PDF",
        ],
      },
    ],
  },

  steps: {
    eyebrow: "Jak to jde",
    title: "Od nápadu po report za čtyři kroky.",
    items: [
      {
        title: "Založ skupinu",
        text: "Pozvi partu odkazem, třeba přes WhatsApp.",
      },
      {
        title: "Naplánujte to",
        text: "Hlasujte, přidávejte místa, Vandr navrhne rozvrh.",
      },
      {
        title: "Vyražte",
        text: "Fotky se sdílí samy, blízcí sledují odkaz.",
      },
      {
        title: "Report na profil",
        text: "Cestu dokončíš, zkontroluješ výběr a zveřejníš.",
      },
    ],
  },

  planet: {
    eyebrow: "Po cestě",
    title: "Celý tvůj svět na jednom globusu.",
    text: "Každá cesta se přidá na profil. Země se rozsvítí, přibudou kilometry, odznaky a body.",
    points: [
      "Navštívené země i ty, kde jsi žil(a)",
      "100 bodů za každou zemi, úrovně od Turisty po Světoběžníka",
      "Odznaky v pěti stupních, od bronzu po diamant",
      "Kam jezdí přátelé a jejich přátelé",
      "Profil soukromý, nebo pro všechny. Rozhoduješ ty",
    ],
    alt: "Profil ve Vandru: globus s navštívenými zeměmi, statistiky a odznaky",
  },

  year: {
    eyebrow: "Hned po stažení",
    title: "Tvoje cesty už máš ve fotkách.",
    text: "Vandr projde fotky v telefonu, najde v nich cesty a udělá z nich reporty. Za minutu máš na globusu všechny země, kde jsi byl(a), a k tomu Můj rok 2026.",
    points: [
      "Cesty z fotek, klidně i z dvaceti tisíc",
      "Reporty hotové, stačí je zveřejnit",
      "Můj rok 2026: dny na cestách, země a fotky na jedné kartě",
      "Rovnou na Instagram story",
    ],
    alt: "Karta Můj rok 2026 ve Vandru: dny na cestách, globus, země, cesty a fotky",
  },

  screens: {
    eyebrow: "Podívej se dovnitř",
    title: "Takhle vypadá Vandr.",
    items: [
      {
        name: "hlasovani",
        alt: "Obrazovka aplikace Vandr: hlasování ve skupině, čím se po Gruzii přesouvat",
        title: "Hlasování",
        text: "Termín, doprava, cokoli. Rozhodne parta.",
      },
      {
        name: "rozvrh",
        alt: "Obrazovka aplikace Vandr: návrh rozvrhu, místa rozdělená do dnů s časy přesunů",
        title: "Návrh rozvrhu",
        text: "Místa do dnů po nejkratší trase.",
      },
      {
        name: "vydaje",
        alt: "Obrazovka aplikace Vandr: výdaje skupiny a přehled, kdo komu kolik dluží",
        title: "Výdaje",
        text: "Kdo co platil a kdo komu dluží.",
      },
      {
        name: "gem",
        alt: "Obrazovka aplikace Vandr: hidden gem Gergeti v Gruzii s fotkou a recenzí",
        title: "Hidden gem",
        text: "Gemy, recenze a hlas Turistické.",
      },
      {
        name: "kontrola",
        alt: "Obrazovka aplikace Vandr: výběr nejlepších fotek a textů z cesty do reportu",
        title: "Výběr do reportu",
        text: "To nejlepší z cesty vybere Vandr.",
      },
      {
        name: "report",
        alt: "Obrazovka aplikace Vandr: report z cesty po Kavkaze s fotkami, čísly a trasou",
        title: "Report",
        text: "Fotky, texty a trasa z jedné cesty.",
      },
      {
        name: "chaty",
        alt: "Obrazovka aplikace Vandr: seznam chatů, běžících a plánovaných cest",
        title: "Chaty a cesty",
        text: "Plánované i běžící cesty na jednom místě.",
      },
    ],
    note: "Ukázky z aplikace s demo daty.",
  },

  faq: {
    title: "Krátce a jasně",
    items: [
      {
        q: "Kolik to stojí?",
        a: "Nic. Stažení i používání je zdarma a bez reklam.",
      },
      {
        q: "Musí mít Vandr i rodina, která jen sleduje?",
        a: "Nemusí. Pošleš jim odkaz na cestu a fotky uvidí v prohlížeči. Plán, hlasování a výdaje zůstanou partě. Odkaz můžeš kdykoli zrušit.",
      },
      {
        q: "Kdo uvidí moje fotky z cesty?",
        a: "Jen lidé, které do skupiny přizveš. Report je na profilu, až ho sám zveřejníš. Soukromý profil vidí jen přátelé.",
      },
      {
        q: "Musím to všechno psát ručně?",
        a: "Ne. Starší cesty Vandr najde ve fotkách v telefonu a reporty z nich připraví sám. Ty je jen zkontroluješ.",
      },
      {
        q: "Musím sdílet polohu?",
        a: "Ne. Aplikace ti to nabídne, protože z polohy kreslí trasu cesty. Funguje ale i bez ní.",
      },
      {
        q: "Na čem Vandr běží?",
        a: "Na Androidu, stáhneš ho z Google Play. Na iPhone chystáme: nech nám e-mail a ozveme se.",
      },
    ],
  },

  final: {
    title: "Kam jedete příště?",
    text: "Založ skupinu, pozvi partu i mámu. Zabere to míň než čekání na kafe na letišti.",
  },

  instagram: {
    title: "Sleduj nás na Instagramu",
    text: "Ukázky z aplikace, hidden gems a novinky.",
    handle: "@vandr.world",
    cta: "Sledovat",
  },

  // Waiting list pro iPhone (formulář, chyby, děkovná obrazovka).
  emailLabel: "Tvůj e-mail",
  placeholder: "tvuj@email.cz",
  button: "Chci Vandr na iPhone",
  buttonBusy: "Zapisuju…",

  errors: {
    invalid: "Tohle nevypadá jako e-mail. Zkontroluj zavináč a tečku.",
    typo: (s: string) => `Nemáš na mysli ${s}? Oprav to a zkus znovu.`,
    typoGeneric: "Zkontroluj prosím, jestli je e-mail napsaný správně.",
    disposable: "Jednorázové schránky nebereme. Zadej prosím svůj běžný e-mail.",
    noMx: "Tahle doména nepřijímá poštu. Zkontroluj část za zavináčem.",
    server: "Nepovedlo se to uložit. Zkus to prosím znovu za chvíli.",
    rateLimited: "Moc pokusů najednou. Zkus to prosím za pár minut.",
  },

  thanks: {
    created: "Jsi na seznamu!",
    exists: "Tenhle e-mail už na seznamu je.",
    text: "Napíšeme ti, až bude Vandr v App Storu.",
    question: "Kam jedeš příště?",
    questionOptional: "(nepovinné)",
    questionPlaceholder: "Třeba Gruzie",
    questionSend: "Uložit",
    questionThanks: "Díky! Připravíme tipy i pro tebe.",
    back: "Zpět na úvod",
  },

  privacyLink: "Zásady ochrany osobních údajů",
  footer: "© 2026 Vandr · vandr.world",
};

export const formatNumber = (n: number) => new Intl.NumberFormat("cs-CZ").format(n);
