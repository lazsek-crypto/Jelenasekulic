import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { site } from "@/data/site";
import { dictionaries, htmlLang, type Locale } from "@/lib/i18n";
import { v3Fonts } from "./fonts";
import "./version3.css";

export const v3Viewport: Viewport = { themeColor: "#8c8d8b" };

/** noindex until this version is chosen, so it does not compete with "/" in search. */
export function v3Metadata(locale: Locale, page?: { title: string; description?: string }): Metadata {
  const t = dictionaries[locale];
  return {
    metadataBase: new URL(site.url),
    title: page ? `${page.title} | ${site.name}` : t.metaTitle,
    description: page?.description ?? t.metaDescription,
    robots: { index: false, follow: false },
  };
}

/** A root layout of its own: nothing here is shared with the other versions. */
export function V3Document({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={htmlLang[locale]} className={v3Fonts}>
      <body>{children}</body>
    </html>
  );
}
