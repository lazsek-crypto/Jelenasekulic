/**
 * PROJEKTI
 *
 * Redoslijed u nizu je redoslijed na sajtu. Prvih 6 su istaknuti radovi
 * (`selectedCount`), a ostali stoje u arhivi ispod njih. Klik na karticu otvara zvanični
 * Behance embed projekta, pa slike u galeriji uvijek prate Behance.
 *
 * NASLOVNA SLIKA: kartica sama prikazuje naslovnu sa Behance-a. Za oštriju i
 * bržu sliku, bez Behance trake preko nje, dodajte projektu `localImage`:
 *      localImage: "/projects/174548267.jpg",
 * a fajl stavite u folder public/projects. Radi i adresa slike sa Behance-a
 * (https://mir-s3-cdn-cf.behance.net/...). Preporuka: 1600 x 1252 px ili više.
 *
 * NOVI PROJEKAT: kopirajte jedan blok. `id` je broj iz Behance linka:
 *  behance.net/gallery/<id>/<Naziv>
 */
import type { Locale } from "@/lib/i18n";

/** Filter prikazuje samo kategorije koje imaju bar jedan projekat. */
export const categories = ["branding", "identity", "digital", "editorial", "illustration"] as const;
export type Category = (typeof categories)[number];

/** Koliko projekata sa vrha liste je istaknuto. */
export const selectedCount = 6;

export type Project = {
  id: number;
  slug: string;
  title: string;
  /** Kratak opis uz naslov. */
  subject?: Record<Locale, string>;
  category: Category;
  behance: string;
  /** Ako postoji, prikazuje se umjesto Behance pregleda. */
  localImage?: string;
};

export const projects: Project[] = [
  {
    id: 174548267,
    slug: "sherpas",
    title: "Sherpas",
    subject: { en: "Restaurant branding", me: "Brendiranje restorana" },
    category: "branding",
    behance: "https://www.behance.net/gallery/174548267/Sherpas-Restaurant-Branding",
  },
  {
    id: 173151097,
    slug: "mental-ecology",
    title: "Mental Ecology",
    subject: { en: "Exhibition, graphic design support", me: "Izložba, grafička podrška" },
    category: "editorial",
    behance: "https://www.behance.net/gallery/173151097/Mental-Ecology-Exhibition-I-Graphic-Design-Support",
  },
  {
    id: 139281975,
    slug: "dr-trade",
    title: "Dr Trade",
    category: "identity",
    behance: "https://www.behance.net/gallery/139281975/Dr-Trade-Visual-Identity",
  },
  {
    id: 139228993,
    slug: "diplomat",
    title: "Diplomat",
    subject: { en: "Property branding", me: "Brendiranje nekretnine" },
    category: "branding",
    behance: "https://www.behance.net/gallery/139228993/Diplomat-Property-Branding",
  },
  {
    id: 86639643,
    slug: "square-26",
    title: "Square 26",
    subject: { en: "Property branding", me: "Brendiranje nekretnine" },
    category: "branding",
    behance: "https://www.behance.net/gallery/86639643/Square-26-Property-Branding",
  },
  {
    id: 86349521,
    slug: "wildlife-watching",
    title: "Wildlife Watching",
    subject: { en: "Parks Dinarides", me: "Parkovi Dinarida" },
    category: "identity",
    behance: "https://www.behance.net/gallery/86349521/Wildlife-Watching-Parks-Dinarides",
  },
  {
    id: 86332327,
    slug: "simtex",
    title: "Simtex",
    category: "identity",
    behance: "https://www.behance.net/gallery/86332327/Simtex-visual-identity",
  },
  {
    id: 79145509,
    slug: "radio-bar",
    title: "Radio Bar",
    subject: { en: "40th anniversary visual identity", me: "Vizuelni identitet za 40 godina" },
    category: "identity",
    behance: "https://www.behance.net/gallery/79145509/Radio-Bar-40th-anniversary-visual-identity",
  },
  {
    id: 78813359,
    slug: "bar-info",
    title: "Bar Info",
    subject: { en: "Internet portal visual identity", me: "Vizuelni identitet internet portala" },
    category: "digital",
    behance: "https://www.behance.net/gallery/78813359/Bar-Info-Internet-Portal-Visual-Identity",
  },
  {
    id: 78810725,
    slug: "digital-collage",
    title: "Digital Collage",
    category: "illustration",
    behance: "https://www.behance.net/gallery/78810725/Digital-Collage",
  },
  {
    id: 73545941,
    slug: "lxxvi",
    title: "LXXVI",
    subject: { en: "Architecture studio visual identity", me: "Vizuelni identitet arhitektonskog studija" },
    category: "identity",
    behance: "https://www.behance.net/gallery/73545941/Visual-Identity-for-the-Architectural-studio-LXXVI",
  },
  {
    id: 70487557,
    slug: "domestico",
    title: "Domestico",
    category: "identity",
    behance: "https://www.behance.net/gallery/70487557/Domestico-I-visual-identity",
  },
  {
    id: 51268243,
    slug: "rezident",
    title: "Rezident",
    subject: { en: "Company branding", me: "Brendiranje kompanije" },
    category: "branding",
    behance: "https://www.behance.net/gallery/51268243/Rezident-Company-Branding",
  },
  {
    id: 51097785,
    slug: "fos-media",
    title: "FOS Media",
    subject: { en: "Internet portal identity", me: "Identitet internet portala" },
    category: "digital",
    behance: "https://www.behance.net/gallery/51097785/FOS-Media-Internet-Portal-Identity",
  },
  {
    id: 40110225,
    slug: "calendar",
    title: "Calendar",
    subject: { en: "Illustrations", me: "Ilustracije" },
    category: "illustration",
    behance: "https://www.behance.net/gallery/40110225/Calendar-illustrations",
  },
  {
    id: 15829131,
    slug: "chiara",
    title: "Chiara",
    category: "branding",
    behance: "https://www.behance.net/gallery/15829131/Chiara",
  },
];
