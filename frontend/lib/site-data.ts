export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  description: string;
  intro: string;
  image: string;
  icon: string;
  benefits: string[];
  steps: { title: string; text: string }[];
  faq: { question: string; answer: string }[];
};

export type SiteMetric = {
  value: number;
  suffix?: string;
  label: string;
  decimals?: number;
};

export const services: Service[] = [
  {
    slug: "montaza-antena",
    title: "Montaža TV i satelitskih antena",
    shortTitle: "Montaža antena",
    eyebrow: "Zemaljski i satelitski prijam",
    description: "Montaža, usmjeravanje i servis DVB-T2 i satelitskih sustava za domove i poslovne objekte.",
    intro: "Ako slika nestaje ili ne možete pronaći programe, provjerit ćemo signal i instalaciju. Kod nove montaže mjerenjem određujemo kamo usmjeriti antenu.",
    image: "/projects/1.JPG",
    icon: "ANT",
    benefits: ["Mjerenje signala i usmjeravanje antene", "Sigurna montaža i uredno vođenje kabela", "Servis postojećih antenskih sustava"],
    steps: [
      { title: "Procjena", text: "Provjeravamo lokaciju, signal i postojeću instalaciju." },
      { title: "Montaža", text: "Postavljamo nosače, antenu, kabele i potrebnu opremu." },
      { title: "Testiranje", text: "Nakon spajanja izmjerimo signal i provjerimo prijam dostupnih programa." },
    ],
    faq: [
      { question: "Koliko traje montaža antene?", answer: "Jednostavne montaže najčešće završavamo isti dan, ovisno o pristupu krovu i stanju instalacije." },
      { question: "Možete li popraviti postojeći sustav?", answer: "Da. Najprije mjerimo signal i provjeravamo antenu, pojačalo, spojeve i kabele." },
    ],
  },
  {
    slug: "starlink-internet-wifi",
    title: "Starlink, internet i Wi-Fi mreže",
    shortTitle: "Starlink i Wi-Fi",
    eyebrow: "Starlink, optika i kućne mreže",
    description: "Postavljamo Starlink, optičke instalacije i 5G opremu. Postojeću Wi-Fi mrežu možemo proširiti tamo gdje je signal slab.",
    intro: "Za Starlink tražimo mjesto s otvorenim pogledom na nebo. Za Wi-Fi gledamo raspored prostorija, koliko ljudi koristi mrežu i gdje veza prekida.",
    image: "/images/internet-usluge-hero.png",
    icon: "NET",
    benefits: ["Odabir položaja terminala i zaštita kabela", "Proširenje Wi-Fi mreže u prostorije sa slabim signalom", "Uredna mrežna i optička instalacija"],
    steps: [
      { title: "Mjerenje", text: "Mjerimo pokrivenost i provjeravamo što ometa signal." },
      { title: "Konfiguracija", text: "Postavljamo terminale, rutere i pristupne točke." },
      { title: "Optimizacija", text: "Mjerimo brzinu veze i provjeravamo prekida li se pri prelasku s jedne pristupne točke na drugu." },
    ],
    faq: [
      { question: "Montirate li Starlink na krov?", answer: "Da. Biramo siguran položaj s otvorenim pogledom prema nebu i uredno provodimo kabel do opreme." },
      { question: "Možete li poboljšati postojeći Wi-Fi?", answer: "Da. Najprije izmjerimo gdje signal slabi. Ovisno o rasporedu prostorija, možemo predložiti mesh sustav ili dodatnu pristupnu točku." },
    ],
  },
  {
    slug: "videonadzor-alarmi",
    title: "Videonadzor i alarmni sustavi",
    shortTitle: "Videonadzor i alarmi",
    eyebrow: "Kamere, snimači i senzori",
    description: "Naš ovlašteni partner planira i ugrađuje videonadzor i alarme te podešava udaljeni pristup kamerama.",
    intro: "Radove tehničke zaštite izvodi ovlašteni partner. S njim dogovarate što kamera treba snimati i koliko dugo želite čuvati snimke. Pri odabiru mjesta za kameru partner provjerava i osvjetljenje.",
    image: "/images/videonadzor-usluge-hero.png",
    icon: "SEC",
    benefits: ["Položaj kamera prema prostoru koji želite nadzirati", "Sigurna pohrana i udaljeni pregled", "Diskretna, uredna instalacija"],
    steps: [
      { title: "Plan", text: "Partner definira zone pokrivanja, opremu i način pohrane." },
      { title: "Ugradnja", text: "Partner montira kamere, senzore, snimač i kabele." },
      { title: "Predaja", text: "Partner postavlja aplikaciju i pokazuje vam kako pogledati snimku." },
    ],
    faq: [
      { question: "Mogu li gledati kamere na mobitelu?", answer: "Da. Partner konfigurira sustav za siguran udaljeni pristup na podržanim uređajima." },
      { question: "Ugrađujete li videonadzor i u poslovne prostore?", answer: "Da. Osim u kuće, partner ugrađuje opremu i u urede, trgovine i skladišta." },
    ],
  },
  {
    slug: "montaza-televizora",
    title: "Montaža televizora i multimedije",
    shortTitle: "Montaža televizora",
    eyebrow: "Zidni nosači i kabeli",
    description: "Sigurna zidna montaža TV-a, skriveni kabeli i povezivanje multimedijske opreme.",
    intro: "Prije bušenja dogovaramo visinu televizora i kuda će proći kabeli. Nosač biramo prema televizoru, zidu i kutu iz kojeg gledate ekran.",
    image: "/images/tv-zid-hero.png",
    icon: "TV",
    benefits: ["Fiksni, nagibni i zglobni nosači", "Skrivanje i organizacija kabela", "Spajanje audio i video opreme"],
    steps: [
      { title: "Pozicija", text: "Dogovaramo visinu, kut gledanja i vrstu nosača." },
      { title: "Montaža", text: "Sigurno pričvršćujemo nosač i televizor na zid." },
      { title: "Povezivanje", text: "Skrivamo kabele i testiramo povezanu opremu." },
    ],
    faq: [
      { question: "Može li TV na knauf zid?", answer: "Često može. Najprije moramo provjeriti konstrukciju zida kako bismo odabrali način pričvršćenja." },
      { question: "Nabavljate li nosač?", answer: "Možemo preporučiti i osigurati nosač prilagođen televizoru i zidu." },
    ],
  },
  {
    slug: "eon-tv-podrska",
    title: "EON TV tehnička podrška",
    shortTitle: "EON TV podrška",
    eyebrow: "Telemach EON TV",
    description: "Postavljanje, povezivanje i rješavanje poteškoća s Telemach EON TV opremom.",
    intro: "Ako EON uređaj ne prikazuje sliku ili gubi vezu, provjeravamo televizor, kabele i mrežne postavke. Pomažemo i pri prvom spajanju uređaja.",
    image: "/projects/10.JPG",
    icon: "EON",
    benefits: ["Povezivanje i početno postavljanje", "Dijagnostika slike, zvuka i mreže", "Jasne upute za korištenje"],
    steps: [
      { title: "Provjera", text: "Pregledavamo uređaj, televizor i mrežnu vezu." },
      { title: "Podešavanje", text: "Spajamo EON uređaj na televizor i kućnu mrežu te podešavamo sliku i zvuk." },
      { title: "Podrška", text: "Pokazujemo vam kako koristiti uređaj i provjeravamo je li problem riješen." },
    ],
    faq: [
      { question: "Pomažete li s EON Smart Boxom?", answer: "Da. Pomažemo kod spajanja, mreže i osnovnog podešavanja podržane opreme." },
      { question: "Možete li provjeriti slab signal?", answer: "Da. Provjeravamo je li uzrok u mreži, kabelima, televizoru ili uređaju." },
    ],
  },
  {
    slug: "a1-podrska",
    title: "A1 tehnička podrška",
    shortTitle: "A1 podrška",
    eyebrow: "Ovlaštena podrška na lokaciji",
    description: "Spajamo A1 opremu i provjeravamo kućnu instalaciju kad imate poteškoća s vezom.",
    intro: "Ako veza prekida, pregledat ćemo opremu i spojeve na vašoj adresi. Ondje možemo podesiti i kućni Wi-Fi.",
    image: "/projects/7.png",
    icon: "A1",
    benefits: ["Povezivanje korisničke opreme", "Provjera kućne instalacije", "Optimizacija lokalne mreže"],
    steps: [
      { title: "Dijagnostika", text: "Opišite nam kada veza prekida. Prema tome provjeravamo opremu i spojeve." },
      { title: "Intervencija", text: "Spajamo opremu i podešavamo mrežu na vašoj adresi." },
      { title: "Kontrola", text: "Nakon podešavanja provjeravamo radi li usluga." },
    ],
    faq: [
      { question: "Dolazite li na kućnu adresu?", answer: "Da. Javite nam adresu kako bismo provjerili pokrivamo li vaše područje i dogovorili termin." },
      { question: "Možete li urediti Wi-Fi nakon spajanja?", answer: "Da. Možemo provjeriti pokrivenost i predložiti poboljšanje kućne mreže." },
    ],
  },
];

export const projects = [
  { src: "/projects/1.JPG", alt: "Krovna TV antena montirana u Zagrebu", category: "Antene" },
  { src: "/projects/19.JPG", alt: "Vanjska oprema za stabilnu internetsku vezu", category: "Internet" },
  { src: "/projects/23.JPG", alt: "Ugrađeni sigurnosni sustav", category: "Sigurnost" },
  { src: "/projects/13.JPG", alt: "Multimedijska instalacija", category: "Multimedija" },
  { src: "/projects/26.JPG", alt: "Satelitska antena na obiteljskom objektu", category: "Antene" },
  { src: "/projects/29.JPG", alt: "Završena terenska instalacija AntenaPRO", category: "Internet" },
  { src: "/projects/4.png", alt: "Detalj završene antenske instalacije", category: "Antene" },
  { src: "/projects/16.JPG", alt: "Tehnička oprema ugrađena na lokaciji", category: "Sigurnost" },
];

export const contact = {
  phoneLabel: "099 333 0036",
  phoneHref: "tel:+385993330036",
  email: "info@antenapro.hr",
  address: "Banatska ulica 38, Zagreb",
  oib: "77718126467",
};

export const siteMetrics: readonly SiteMetric[] = [
  { value: 20, suffix: "+", label: "godina iskustva" },
  { value: 2000, suffix: "+", label: "zadovoljnih klijenata" },
  { value: 24, suffix: " h", label: "brzi odaziv" },
];

export const aboutSiteMetrics: readonly SiteMetric[] = [
  { value: 2017, label: "godina osnivanja" },
  { value: services.length, label: "područja usluga" },
  { value: 2, label: "partnerska operatora" },
];

export const PRIMARY_ROUTES = [
  "/",
  "/usluge/montaza-antena",
  "/o-nama",
  "/projekti",
  "/kontakt",
] as const;

export const SECONDARY_SERVICE_ROUTES = services
  .slice(1)
  .map((service) => `/usluge/${service.slug}`);

export const LEGAL_ROUTES = [
  "/politika-privatnosti",
  "/pravila-o-kolacicima",
] as const;

export const PUBLIC_ROUTES = [
  ...PRIMARY_ROUTES,
  ...SECONDARY_SERVICE_ROUTES,
  ...LEGAL_ROUTES,
];
