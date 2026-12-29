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
