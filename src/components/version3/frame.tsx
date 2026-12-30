import type { ReactNode } from "react";
import { site } from "@/data/site";
import { dictionaries, htmlLang, localePath, type Locale } from "@/lib/i18n";
import { v3Copy } from "./copy";
import { anyDemo } from "./cover";
import { CopyEmail } from "./copy-email";
import { v3Path } from "./paths";

export function External({ href, locale, className, children }: { href: string; locale: Locale; className?: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" className={className}>
      {children}
      <span className="sr-only"> {dictionaries[locale].newTab}</span>
    </a>
  );
}

/** Navigation and footer. `page` is the slug of the current page, if it is not the sentence itself. */
export function Frame({ locale, page, children }: { locale: Locale; page?: string; children: ReactNode }) {
  const t = dictionaries[locale];
  const c = v3Copy[locale];
  // Plain links throughout: the browser animates between documents, see @view-transition in version3.css.
  return (
    <>
      <a href="#main" className="skip">
        {t.skip}
      </a>
      <header className="bar">
        {page ? (
          <a href={v3Path(locale)}>{site.name}</a>
        ) : (
          <p>{anyDemo ? `${c.hint} ${c.demo}` : c.hint}</p>
        )}
        <nav aria-label={t.mainNav}>
          <a href={v3Path(locale, "about")} aria-current={page === "about" ? "page" : undefined}>
            {t.nav.about}
          </a>
          <a href="#contact">{t.nav.contact}</a>
          <span role="group" aria-label={t.language}>
            {(["en", "me"] as const).map((code) => (
              <a key={code} href={v3Path(code, page)} lang={htmlLang[code]} hrefLang={htmlLang[code]} aria-current={code === locale ? "true" : undefined}>
                {code.toUpperCase()}
              </a>
            ))}
          </span>
        </nav>
      </header>

      <main id="main">{children}</main>

      <footer className="bar foot">
        <p>© 2026 {site.name}</p>
        <CopyEmail email={site.email} label={t.copyEmail} copiedLabel={t.copied} />
        <External href={site.behance} locale={locale}>Behance</External>
        <External href={site.linkedin} locale={locale}>LinkedIn</External>
        <a href={localePath[locale]}>{c.version1}</a>
        <a href={locale === "en" ? "/version2" : "/version2/me"}>{c.version2}</a>
        <External href="https://nanostar.me" locale={locale}>{t.builtBy}</External>
      </footer>
    </>
  );
}

/** The last words of the sentence. */
export function Write({ locale }: { locale: Locale }) {
  return (
    <>
      {v3Copy[locale].write}{" "}
      <a className="name email" href={`mailto:${site.email}`}>
        {site.email}
      </a>
    </>
  );
}
