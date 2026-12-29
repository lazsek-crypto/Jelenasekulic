/**
 * PROJEKTI
 *
 * Svih 8 projekata ispod su PRIMJERI: nazivi, opisi i slike su izmišljeni i
 * služe da se vidi kako sajt izgleda. Zato imaju `sample: true`, što na sajtu
 * prikazuje oznaku "Sample" / "Primjer".
 *
 * Kako zamijeniti primjer pravim projektom:
 *  1. Slike stavite u  public/work/<slug>/  kao  cover.webp, 01.webp, 02.webp ...
 *     (preporuka: 1600 x 1200 px ili veće, odnos 4:3, .webp ili .jpg).
 *  2. Ispod promijenite title, year, category, summary, role i images.
 *  3. U `behance` zalijepite link baš tog projekta, npr.
 *     https://www.behance.net/gallery/123456789/Naziv-projekta
 *  4. Obrišite red `sample: true`.
 *
 * Redoslijed u nizu je redoslijed na sajtu.
 */
import { site } from "./site";
import type { Locale } from "@/lib/i18n";

export const categories = ["branding", "uiux", "identity", "editorial"] as const;
export type Category = (typeof categories)[number];

type Localized = Record<Locale, string>;

export type ProjectImage = { src: string; alt: Localized };

export type Project = {
  slug: string;
  title: string;
  /** Kratak opis ispod naslova na kartici. */
  subject: Localized;
  category: Category;
  year: number;
  summary: Localized;
  role: Localized;
  /** Prva slika je naslovna. */
  images: ProjectImage[];
  behance: string;
  sample?: boolean;
};

export const projects: Project[] = [
  {
    slug: "bura",
    title: "Bura",
    subject: { en: "Festival of wind and sound", me: "Festival vjetra i zvuka" },
    category: "identity",
    year: 2026,
    summary: {
      en: "An identity drawn by its own subject. Straight lines enter from the left, meet a gust and bend, so no two posters repeat. Three colours separate the days.",
      me: "Identitet koji crta sama tema. Prave linije ulaze slijeva, nailaze na udar vjetra i savijaju se, pa se nijedan plakat ne ponavlja. Tri boje razdvajaju dane.",
    },
    role: { en: "Identity, posters, tickets", me: "Identitet, plakati, ulaznice" },
    images: [
      { src: "/work/bura/cover.webp", alt: { en: "Three festival posters with lines bent by wind", me: "Tri festivalska plakata sa linijama koje savija vjetar" } },
      { src: "/work/bura/01.webp", alt: { en: "Close-up of the wind line pattern", me: "Detalj uzorka od linija vjetra" } },
      { src: "/work/bura/02.webp", alt: { en: "Four tickets, one for each day and one for all days", me: "Četiri ulaznice, po jedna za svaki dan i jedna za sve dane" } },
    ],
    behance: site.behance, // <- link ovog projekta na Behance-u
    sample: true,
  },
  {
    slug: "maslina",
    title: "Maslina",
    subject: { en: "Olive oil packaging", me: "Ambalaža za maslinovo ulje" },
    category: "branding",
    year: 2026,
    summary: {
      en: "A brand and packaging range for a small olive oil producer. One olive shape does all the work: it fills the tins as a pattern and stands alone on the labels.",
      me: "Brend i ambalaža za malog proizvođača maslinovog ulja. Jedan oblik masline nosi sve: kao uzorak ispunjava limenke, a na etiketama stoji sam.",
    },
    role: { en: "Brand identity, packaging", me: "Brend identitet, ambalaža" },
    images: [
      { src: "/work/maslina/cover.webp", alt: { en: "Three olive oil tins with an olive pattern", me: "Tri limenke maslinovog ulja sa uzorkom maslina" } },
      { src: "/work/maslina/01.webp", alt: { en: "Pattern of olives and leaves on dark green", me: "Uzorak maslina i listova na tamnozelenoj" } },
      { src: "/work/maslina/02.webp", alt: { en: "Three labels, each with a single olive", me: "Tri etikete, svaka sa po jednom maslinom" } },
    ],
    behance: site.behance, // <- link ovog projekta na Behance-u
    sample: true,
  },
  {
    slug: "tide",
    title: "Tide",
    subject: { en: "Ferry app", me: "Aplikacija za trajekt" },
    category: "uiux",
    year: 2026,
    summary: {
      en: "A ticket app built around one question: when does the next ferry leave? The answer is the largest thing on screen. A single wave shows how far along the trip is.",
      me: "Aplikacija za karte izgrađena oko jednog pitanja: kad polazi sljedeći trajekt? Odgovor je najveća stvar na ekranu. Jedan talas pokazuje dokle je putovanje stiglo.",
    },
    role: { en: "UX, interface design, prototype", me: "UX, dizajn interfejsa, prototip" },
    images: [
      { src: "/work/tide/cover.webp", alt: { en: "Two phones showing departures and a boarding pass", me: "Dva telefona sa polascima i kartom za ukrcavanje" } },
      { src: "/work/tide/01.webp", alt: { en: "Departure time set large above blue waves", me: "Vrijeme polaska ispisano krupno iznad plavih talasa" } },
      { src: "/work/tide/02.webp", alt: { en: "Four trip states with a wave as progress bar", me: "Četiri stanja putovanja sa talasom kao pokazateljem" } },
    ],
    behance: site.behance, // <- link ovog projekta na Behance-u
    sample: true,
  },
  {
    slug: "kamen",
    title: "Kamen",
    subject: { en: "Quarterly on stone building", me: "Kvartalnik o gradnji u kamenu" },
    category: "editorial",
    year: 2025,
    summary: {
      en: "A magazine about building with stone. Covers are stacked from cut-paper shapes, one arrangement per issue. Inside, wide margins leave the pictures room to be heavy.",
      me: "Časopis o gradnji u kamenu. Naslovnice su složene od oblika rezanih iz papira, svaki broj drugačije. Unutra široke margine ostavljaju slikama prostor da budu teške.",
    },
    role: { en: "Art direction, layout, covers", me: "Art direkcija, prelom, naslovnice" },
    images: [
      { src: "/work/kamen/cover.webp", alt: { en: "Two magazine covers with stacked stone shapes", me: "Dvije naslovnice sa naslaganim oblicima kamena" } },
      { src: "/work/kamen/01.webp", alt: { en: "Magazine spread about dry stone walls", me: "Duplerica o suvomeđama" } },
      { src: "/work/kamen/02.webp", alt: { en: "Set of twelve cut-paper stones", me: "Set od dvanaest kamenova rezanih iz papira" } },
    ],
    behance: site.behance, // <- link ovog projekta na Behance-u
    sample: true,
  },
  {
    slug: "zrno",
    title: "Zrno",
    subject: { en: "Coffee roastery", me: "Pržionica kafe" },
    category: "branding",
    year: 2025,
    summary: {
      en: "A circle and one curved cut make a coffee bean. Turned, recoloured and repeated, the same mark covers bags, cups and shop walls without needing anything else.",
      me: "Krug i jedan zakrivljeni rez čine zrno kafe. Zaokrenut, obojen i ponovljen, isti znak pokriva kese, šolje i zidove radnje i ne traži ništa drugo.",
    },
    role: { en: "Logo, packaging, pattern", me: "Logo, ambalaža, uzorak" },
    images: [
      { src: "/work/zrno/cover.webp", alt: { en: "Three coffee bags in red, burgundy and cream", me: "Tri kese kafe u crvenoj, bordo i krem boji" } },
      { src: "/work/zrno/01.webp", alt: { en: "Grid of coffee bean marks in four colours", me: "Mreža znakova zrna kafe u četiri boje" } },
      { src: "/work/zrno/02.webp", alt: { en: "Coffee cup from above with the bean mark in the crema", me: "Šolja kafe odozgo sa znakom zrna u kremi" } },
    ],
    behance: site.behance, // <- link ovog projekta na Behance-u
    sample: true,
  },
  {
    slug: "arhiv",
    title: "Arhiv",
    subject: { en: "Online museum collection", me: "Muzejska zbirka na internetu" },
    category: "uiux",
    year: 2025,
    summary: {
      en: "A collection site you browse by shape. Every object is reduced to a silhouette, so visitors can find a jug without knowing its period or its name.",
      me: "Sajt zbirke koji se pregleda po obliku. Svaki predmet je sveden na siluetu, pa posjetilac može da nađe krčag i kad ne zna ni period ni naziv.",
    },
    role: { en: "UX, web design, icon set", me: "UX, web dizajn, set ikona" },
    images: [
      { src: "/work/arhiv/cover.webp", alt: { en: "Museum website with a grid of object silhouettes", me: "Sajt muzeja sa mrežom silueta predmeta" } },
      { src: "/work/arhiv/01.webp", alt: { en: "Object page with a large vase silhouette", me: "Stranica predmeta sa velikom siluetom vaze" } },
      { src: "/work/arhiv/02.webp", alt: { en: "Set of object silhouettes on black", me: "Set silueta predmeta na crnoj" } },
    ],
    behance: site.behance, // <- link ovog projekta na Behance-u
    sample: true,
  },
  {
    slug: "sezona",
    title: "Sezona",
    subject: { en: "Seasonal cookbook", me: "Kuvar po sezonama" },
    category: "editorial",
    year: 2025,
    summary: {
      en: "A cookbook ordered by month, not by course. Fruit cut in half marks each chapter, and short recipes get large type so the page can be read from across the kitchen.",
      me: "Kuvar poređan po mjesecima, a ne po jelima. Prepolovljeno voće označava svako poglavlje, a kratki recepti su krupno složeni da se čitaju i s drugog kraja kuhinje.",
    },
    role: { en: "Book design, illustration", me: "Dizajn knjige, ilustracija" },
    images: [
      { src: "/work/sezona/cover.webp", alt: { en: "Cookbook cover with halved fruit on green", me: "Naslovnica kuvara sa prepolovljenim voćem na zelenoj" } },
      { src: "/work/sezona/01.webp", alt: { en: "Spread for July with a tomato recipe", me: "Duplerica za jul sa receptom za paradajz" } },
      { src: "/work/sezona/02.webp", alt: { en: "Pattern of halved fruit", me: "Uzorak od prepolovljenog voća" } },
    ],
    behance: site.behance, // <- link ovog projekta na Behance-u
    sample: true,
  },
  {
    slug: "nota",
    title: "Nota",
    subject: { en: "Music school", me: "Muzička škola" },
    category: "identity",
    year: 2025,
    summary: {
      en: "Five lines and a dot are enough to write music, so they are enough to write the name. The dots grow and shrink to give each instrument its own rhythm.",
      me: "Pet linija i tačka dovoljni su da se zapiše muzika, pa su dovoljni i za ime. Tačke rastu i smanjuju se i svakom instrumentu daju njegov ritam.",
    },
    role: { en: "Visual identity, lettering, posters", me: "Vizuelni identitet, slova, plakati" },
    images: [
      { src: "/work/nota/cover.webp", alt: { en: "The word nota written in dots on five lines", me: "Riječ nota ispisana tačkama na pet linija" } },
      { src: "/work/nota/01.webp", alt: { en: "Dot letters on coloured tiles", me: "Slova od tačaka na obojenim poljima" } },
      { src: "/work/nota/02.webp", alt: { en: "Posters for piano, cello and voice", me: "Plakati za klavir, violončelo i pjevanje" } },
    ],
    behance: site.behance, // <- link ovog projekta na Behance-u
    sample: true,
  },
];
