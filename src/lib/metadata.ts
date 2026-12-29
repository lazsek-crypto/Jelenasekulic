import type { Metadata } from "next";
import { site } from "@/data/site";
import { dictionaries, htmlLang, localePath, type Locale } from "./i18n";

export function buildMetadata(locale: Locale): Metadata {
  const t = dictionaries[locale];
  return {
    metadataBase: new URL(site.url),
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: localePath[locale],
      languages: { [htmlLang.en]: "/", [htmlLang.me]: "/me", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: t.metaTitle,
      description: t.metaDescription,
      url: localePath[locale],
      locale: locale === "en" ? "en_US" : "sr_ME",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image" },
  };
}
