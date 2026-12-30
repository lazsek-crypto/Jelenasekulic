import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/data/site";
import { dictionaries, htmlLang, type Locale } from "@/lib/i18n";
import { v2Fonts } from "./fonts";
import "./version2.css";

export const v2Path: Record<Locale, string> = { en: "/version2", me: "/version2/me" };

/** noindex until this version is chosen, so it does not compete with "/" in search. */
export function v2Metadata(locale: Locale): Metadata {
  const t = dictionaries[locale];
  return {
    metadataBase: new URL(site.url),
    title: t.metaTitle,
    description: t.metaDescription,
    robots: { index: false, follow: false },
  };
}

/** A root layout of its own: nothing here is shared with the pages at "/" and "/me". */
export function V2Document({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={htmlLang[locale]} className={v2Fonts}>
      <body>{children}</body>
    </html>
  );
}
