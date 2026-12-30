// Texty společné pro celý web (tlačítka, formulář, pozvánka). Texty úvodní stránky jsou v content/home.ts.
import { home } from "@/content/home";

export const copy = {
  title: home.title,
  description: home.description,

  // Nadpis úvodu po větách (stránka, náhled odkazu a spodní lišta).
  hero: {
    main: "Svět je velký.",
    accent: "S partou je lepší.",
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
    qrText: "Pošle tě rovnou do obchodu pro tvůj telefon.",
    qrAlt: "QR kód ke stažení aplikace Vandr",
    iphoneAsk: "Máš iPhone?",
    iphoneLink: "Máš iPhone? Nech nám e-mail.",
    // Majitel 26. 11. 2026: waiting list jen pro iPhone, věta doslova ze zadání.
    iphone: "Na iPhone chystáme. Nech nám e-mail, ozveme se.",
    iphoneNote: "Napíšeme ti jednou, až bude Vandr v App Storu. Žádný spam.",
    trademark: "Google Play a logo Google Play jsou ochranné známky společnosti Google LLC. Apple a logo Apple jsou ochranné známky společnosti Apple Inc. App Store je servisní značka Apple Inc.",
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
