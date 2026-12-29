/**
 * PROJEKTI
 *
 * Nazivi i linkovi su sa Jeleninog Behance profila, od najnovijeg ka najstarijem.
 * Redoslijed u nizu je redoslijed na sajtu.
 *
 * Projekat bez `details` prikazuje se kao tipografska kartica koja vodi pravo na
 * Behance. Kad stignu slike:
 *  1. Stavite ih u  public/work/<slug>/  kao  cover.webp, 01.webp, 02.webp ...
 *     (preporuka: 1600 x 1200 px ili veće, odnos 4:3, .webp ili .jpg).
 *  2. Dodajte `details` projektu, na primjer:
 *
 *     details: {
 *       year: 2023,
 *       summary: { en: "...", me: "..." },
 *       role: { en: "Logo, menus", me: "Logo, meniji" },
 *       images: [
 *         { src: "/work/sherpas/cover.webp", alt: { en: "...", me: "..." } },
 *       ],
 *     },
 *
 * Kartica tada prikazuje prvu sliku, a klik otvara detalje projekta.
 */
import type { Locale } from "@/lib/i18n";

/** Filter prikazuje samo kategorije koje imaju bar jedan projekat. */
export const categories = ["branding", "identity", "graphic", "uiux", "editorial"] as const;
export type Category = (typeof categories)[number];

type Localized = Record<Locale, string>;

export type ProjectImage = { src: string; alt: Localized };

export type ProjectDetails = {
  year: number;
  summary: Localized;
  role: Localized;
  /** Prva slika je naslovna. */
  images: [ProjectImage, ...ProjectImage[]];
};

export type Project = {
  slug: string;
  title: string;
  /** Kratak opis uz naslov na kartici. */
  subject?: Localized;
  category: Category;
  behance: string;
  details?: ProjectDetails;
};

export type DetailedProject = Project & { details: ProjectDetails };

export const projects: Project[] = [
  {
    slug: "sherpas",
    title: "Sherpas",
    subject: { en: "Restaurant branding", me: "Brendiranje restorana" },
    category: "branding",
    behance: "https://www.behance.net/gallery/174548267/Sherpas-Restaurant-Branding",
  },
  {
    slug: "mental-ecology",
    title: "Mental Ecology",
    subject: { en: "Exhibition, graphic design support", me: "Izložba, grafička podrška" },
    category: "graphic",
    behance: "https://www.behance.net/gallery/173151097/Mental-Ecology-Exhibition-I-Graphic-Design-Support",
  },
  {
    slug: "dr-trade",
    title: "Dr Trade",
    subject: { en: "Visual identity", me: "Vizuelni identitet" },
    category: "identity",
    behance: "https://www.behance.net/gallery/139281975/Dr-Trade-Visual-Identity",
  },
  {
    slug: "diplomat",
    title: "Diplomat",
    subject: { en: "Property branding", me: "Brendiranje nekretnine" },
    category: "branding",
    behance: "https://www.behance.net/gallery/139228993/Diplomat-Property-Branding",
  },
  {
    slug: "square-26",
    title: "Square 26",
    subject: { en: "Property branding", me: "Brendiranje nekretnine" },
    category: "branding",
    behance: "https://www.behance.net/gallery/86639643/Square-26-Property-Branding",
  },
  {
    slug: "wildlife-watching",
    title: "Wildlife Watching",
    subject: { en: "Parks Dinarides", me: "Parkovi Dinarida" },
    category: "graphic",
    behance: "https://www.behance.net/gallery/86349521/Wildlife-Watching-Parks-Dinarides",
  },
  {
    slug: "simtex",
    title: "Simtex",
    subject: { en: "Visual identity", me: "Vizuelni identitet" },
    category: "identity",
    behance: "https://www.behance.net/gallery/86332327/Simtex-visual-identity",
  },
  {
    slug: "radio-bar",
    title: "Radio Bar",
    subject: { en: "40th anniversary visual identity", me: "Vizuelni identitet za 40 godina" },
    category: "identity",
    behance: "https://www.behance.net/gallery/79145509/Radio-Bar-40th-anniversary-visual-identity",
  },
  {
    slug: "bar-info",
    title: "Bar Info",
    subject: { en: "Internet portal visual identity", me: "Vizuelni identitet internet portala" },
    category: "identity",
    behance: "https://www.behance.net/gallery/78813359/Bar-Info-Internet-Portal-Visual-Identity",
  },
  {
    slug: "digital-collage",
    title: "Digital Collage",
    category: "graphic",
    behance: "https://www.behance.net/gallery/78810725/Digital-Collage",
  },
  {
    slug: "lxxvi",
    title: "LXXVI",
    subject: { en: "Architecture studio visual identity", me: "Vizuelni identitet arhitektonskog studija" },
    category: "identity",
    behance: "https://www.behance.net/gallery/73545941/Visual-Identity-for-the-Architectural-studio-LXXVI",
  },
  {
    slug: "domestico",
    title: "Domestico",
    subject: { en: "Visual identity", me: "Vizuelni identitet" },
    category: "identity",
    behance: "https://www.behance.net/gallery/70487557/Domestico-I-visual-identity",
  },
  {
    slug: "rezident",
    title: "Rezident",
    subject: { en: "Company branding", me: "Brendiranje kompanije" },
    category: "branding",
    behance: "https://www.behance.net/gallery/51268243/Rezident-Company-Branding",
  },
  {
    slug: "fos-media",
    title: "FOS Media",
    subject: { en: "Internet portal identity", me: "Identitet internet portala" },
    category: "identity",
    behance: "https://www.behance.net/gallery/51097785/FOS-Media-Internet-Portal-Identity",
  },
  {
    slug: "calendar",
    title: "Calendar",
    subject: { en: "Illustrations", me: "Ilustracije" },
    category: "graphic",
    behance: "https://www.behance.net/gallery/40110225/Calendar-illustrations",
  },
  {
    slug: "chiara",
    title: "Chiara",
    category: "graphic",
    behance: "https://www.behance.net/gallery/15829131/Chiara",
  },
];
