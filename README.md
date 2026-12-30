# jelenasekulic.com

Portfolio Jelene Sekulić. Next.js (App Router), TypeScript, Tailwind CSS.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Gdje se šta mijenja

| Šta | Gdje |
| --- | --- |
| Projekti i naslovne slike | `src/data/projects.ts` |
| Email, Behance i LinkedIn | `src/data/site.ts` |
| Svi tekstovi, EN i ME | `src/lib/i18n.ts` |
| Boje i teme | `src/app/globals.css` |

Kartice bez prave slike prikazuju demo grafiku iz `public/demo`. Uputstvo za prave slike je na vrhu fajla `src/data/projects.ts`.

Engleski je na `/`, crnogorski na `/me`.

## Verzija 2

Stoji na `/version2` (engleski) i `/version2/me` (crnogorski), sa svojim root layoutom i stilovima, pa ne dijeli CSS sa `/`. Ima `noindex` i nije u sitemapu dok se ne izabere.

| Šta | Gdje |
| --- | --- |
| Tekstovi samo za verziju 2 | `src/components/version2/copy.ts` |
| Boje hrbata | `src/components/version2/tones.ts` |
| Slovni slogovi projekata | `src/components/version2/plates.tsx` |

Projekti i ostali tekstovi su zajednički. Verzije 2 i 3 prikazuju demo fotografije iz `public/demo-photos` (izvori i licenca su u `src/data/demo-photos.ts`). Kad projekat dobije `image` u `src/data/projects.ts`, ona zamjenjuje demo fotografiju.

## Verzija 3

Stoji na `/version3` (engleski) i `/version3/me` (crnogorski). Cio portfolio je jedan tekst, a svaki projekat je riječ u njemu i ima svoju stranicu, npr. `/version3/sherpas`. Ima svoj root layout i stilove, `noindex` i nije u sitemapu dok se ne izabere.

| Šta | Gdje |
| --- | --- |
| Tekst početne strane | `sentence` u `src/components/version3/copy.ts` |
| Boje i veličine | `src/components/version3/version3.css` |

Novi projekat iz `src/data/projects.ts` treba dodati i u `sentence`, na oba jezika. Ako se zaboravi, build javlja grešku. Demo slike dolaze iz `src/data/demo-photos.ts`. Kad projekat dobije `image`, prava slika zamjenjuje demo sliku u tekstu i na njegovoj stranici, a napomena o demo slikama nestaje sama.
