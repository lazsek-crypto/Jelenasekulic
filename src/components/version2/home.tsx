import { site } from "@/data/site";
import { dictionaries, htmlLang, localePath, type Locale } from "@/lib/i18n";
import { v2Copy } from "./copy";
import { CopyEmail } from "./copy-email";
import { v2Path } from "./document";
import { Shelf } from "./shelf";

const plain = (text: string) => text.replaceAll("*", "");

export function V2Home({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const c = v2Copy[locale];
  const { categories, filterLabel, close, viewBehance, newTab, role, year, category } = t;

  const external = (href: string, label: string) => (
    <a href={href} target="_blank" rel="noopener">
      {label}
      <span className="sr-only"> {newTab}</span>
    </a>
  );

  return (
    <>
      <a href="#work" className="skip">
        {t.skip}
      </a>

      <header className="top">
        <p>{c.intro}</p>
        <nav aria-label={t.mainNav}>
          <a href="#about">{t.nav.about}</a>
          <a href="#contact">{t.nav.contact}</a>
          <span className="languages" role="group" aria-label={t.language}>
            {(["en", "me"] as const).map((code) => (
              // A plain link: each language has its own root layout.
              <a key={code} href={v2Path[code]} lang={htmlLang[code]} hrefLang={htmlLang[code]} aria-current={code === locale ? "page" : undefined}>
                {code.toUpperCase()}
              </a>
            ))}
          </span>
        </nav>
      </header>

      <main>
        <h1 className="name">{site.name}</h1>

        <section id="work" aria-label={t.labels.work}>
          <Shelf locale={locale} t={{ categories, filterLabel, close, viewBehance, newTab, role, year, category, ...c }} />
          <p className="hint">{c.hint}</p>
        </section>

        <section id="about" className="about">
          <h2>{plain(t.aboutTitle)}</h2>
          <div className="about-text">
            {t.aboutText.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl className="services">
            {t.services.map((service) => (
              <div key={service.title}>
                <dt>{service.title}</dt>
                <dd>{service.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" className="contact">
          <h2>{plain(t.contactTitle)}</h2>
          <p className="contact-text">{t.contactText}</p>
          <a className="email" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <div className="contact-actions">
            <a className="button button-solid" href={`mailto:${site.email}`}>
              {c.write}
            </a>
            <CopyEmail email={site.email} label={t.copyEmail} copiedLabel={t.copied} />
            <span className="contact-links">
              {external(site.behance, "Behance")}
              {external(site.linkedin, "LinkedIn")}
            </span>
          </div>
          <footer>
            <p>© 2026 {site.name}</p>
            <a href={localePath[locale]}>{c.version1}</a>
            {external("https://nanostar.me", t.builtBy)}
          </footer>
        </section>
      </main>
    </>
  );
}
