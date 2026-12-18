import { indexable, pages, url } from "../content/site";
import { locales, site } from "../i18n/locales";
export default function sitemap() {
  return indexable
    ? pages.flatMap((page) =>
        locales.map((locale) => ({
          url: site + url(locale, page),
          alternates: { languages: { fr: site + url("fr", page), en: site + url("en", page) } },
        })),
      )
    : [];
}
