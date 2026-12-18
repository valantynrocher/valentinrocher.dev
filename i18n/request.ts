import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { locales } from "./locales";
export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(locales, requested) ? requested : "fr";
  return { locale, messages: (await import(`../content/${locale}.json`)).default };
});
