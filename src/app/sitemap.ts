import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { htmlLang } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { [htmlLang.en]: site.url, [htmlLang.me]: `${site.url}/me` };
  return [
    { url: site.url, alternates: { languages } },
    { url: `${site.url}/me`, alternates: { languages } },
  ];
}
