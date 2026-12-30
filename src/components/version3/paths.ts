import type { Locale } from "@/lib/i18n";

const base: Record<Locale, string> = { en: "/version3", me: "/version3/me" };

/** Without a page: the sentence. Otherwise a project slug or "about". */
export const v3Path = (locale: Locale, page?: string) => (page ? `${base[locale]}/${page}` : base[locale]);
