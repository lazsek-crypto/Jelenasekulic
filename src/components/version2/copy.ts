import type { Locale } from "@/lib/i18n";

/** Texts that exist only in version 2. Everything else comes from src/lib/i18n.ts. */
const en = {
  intro: "Graphic designer. Brand identity, editorial, digital and illustration.",
  shelf: "Projects",
  hint: "The photographs are demo images, not Jelena’s work. Her projects are on Behance.",
  demo: "Demo image",
  open: "Open project",
  next: "Next project",
  write: "Write to me",
  version1: "Version 1",
};

export type V2Copy = typeof en;

const me: V2Copy = {
  intro: "Grafička dizajnerka. Brend identitet, editorijal, digital i ilustracija.",
  shelf: "Projekti",
  hint: "Fotografije su demo slike, a ne Jelenini radovi. Njeni projekti su na Behance-u.",
  demo: "Demo slika",
  open: "Otvorite projekat",
  next: "Sljedeći projekat",
  write: "Pišite mi",
  version1: "Verzija 1",
};

export const v2Copy: Record<Locale, V2Copy> = { en, me };
