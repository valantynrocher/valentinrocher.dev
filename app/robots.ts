import { indexable } from "../content/site";
import { site } from "../i18n/locales";
export default function robots() {
  return {
    rules: { userAgent: "*", ...(indexable ? { allow: "/" } : { disallow: "/" }) },
    sitemap: indexable ? `${site}/sitemap.xml` : undefined,
  };
}
