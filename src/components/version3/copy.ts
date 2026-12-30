import type { Locale } from "@/lib/i18n";

/**
 * Texts that exist only in version 3. Everything else comes from src/lib/i18n.ts.
 *
 * `sentence` is the whole portfolio. [slug] stands for a project from
 * src/data/projects.ts, and its words always come before it, because the
 * project pages pick the sentence up in the middle. The build fails if a project is missing here.
 */
const en = {
  sentence:
    "I am a graphic designer. I branded the restaurant [sherpas], the properties [diplomat] and [square-26], the company [rezident], and [chiara]. " +
    "I designed visual identities for the architecture studio [lxxvi], for the 40th anniversary of [radio-bar], for [simtex], [domestico] and [dr-trade], and for Parks Dinarides, [wildlife-watching]. " +
    "I gave an identity to the internet portals [bar-info] and [fos-media]. " +
    "I gave graphic design support to the exhibition [mental-ecology]. " +
    "I illustrated [calendar] and made [digital-collage].",
  write: "Write to me at",
  hint: "The names in white are projects.",
  demo: "Demo images, not the original work.",
  next: "Next project",
  back: "All projects",
  version1: "Version 1",
  version2: "Version 2",
};

export type V3Copy = typeof en;

const me: V3Copy = {
  sentence:
    "Ja sam grafička dizajnerka. Brendirala sam restoran [sherpas], nekretnine [diplomat] i [square-26], kompaniju [rezident] i projekat [chiara]. " +
    "Radila sam vizuelne identitete za arhitektonski studio [lxxvi], za 40 godina koje je slavio [radio-bar], za brendove [simtex], [domestico] i [dr-trade] i za projekat Parkova Dinarida, [wildlife-watching]. " +
    "Dala sam identitet internet portalima [bar-info] i [fos-media]. " +
    "Bila sam grafička podrška izložbi [mental-ecology]. " +
    "Ilustrovala sam [calendar] i napravila [digital-collage].",
  write: "Pišite mi na",
  hint: "Nazivi u bijeloj boji su radovi.",
  demo: "Slike su demo, nisu originalni radovi.",
  next: "Sljedeći rad",
  back: "Svi radovi",
  version1: "Verzija 1",
  version2: "Verzija 2",
};

export const v3Copy: Record<Locale, V3Copy> = { en, me };
