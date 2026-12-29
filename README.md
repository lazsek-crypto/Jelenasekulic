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
| Projekti (naslov, opis, godina, Behance link) | `src/data/projects.ts` |
| Slike projekata | `public/work/<slug>/` |
| Email, Behance i LinkedIn | `src/data/site.ts` |
| Svi tekstovi, EN i ME | `src/lib/i18n.ts` |
| Boje i teme | `src/app/globals.css` |

Projekti sa `sample: true` su izmišljeni primjeri i na sajtu nose oznaku "Sample" / "Primjer".
Uputstvo za zamjenu je na vrhu fajla `src/data/projects.ts`.

Engleski je na `/`, crnogorski na `/me`.
