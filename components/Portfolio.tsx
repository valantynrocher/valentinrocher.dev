import type { Metadata } from "next";
import type { ReactNode } from "react";
import en from "../content/en.json";
import fr from "../content/fr.json";
import { cases, indexable, type Page, publication, sources, url } from "../content/site";
import { type Locale, site } from "../i18n/locales";
import { Diagram } from "./Diagram";
import { Header } from "./Header";
export const copy = { fr, en };
type Props = { locale: Locale };
export function title(page: Page, t: typeof fr) {
  switch (page) {
    case "home":
      return "Valentin Rocher — Product Builder";
    case "about":
    case "contact":
    case "work":
      return t[page];
    case "approach":
      return t.method;
    default:
      return t[`${page}Title`];
  }
}
export function metadata(locale: Locale, page: Page): Metadata {
  const t = copy[locale];
  const name = title(page, t);
  const description =
    page === "home"
      ? t.description
      : page === "about"
        ? t.profileIntro
        : page === "approach"
          ? t.methodIntro
          : page === "work"
            ? t.workIntro
            : page === "contact"
              ? t.contactIntro
              : t[`${page}Context`];
  const canonical = url(locale, page);
  return {
    metadataBase: new URL(site),
    title: page === "home" ? name : `${name} — Valentin Rocher`,
    description,
    alternates: { canonical, languages: { fr: url("fr", page), en: url("en", page) } },
    robots: { index: indexable, follow: indexable },
    openGraph: {
      title: name,
      description,
      url: canonical,
      locale: locale === "fr" ? "fr_FR" : "en_GB",
      siteName: "Valentin Rocher",
      images: ["/preview"],
    },
  };
}
export function Frame({ locale, page, children }: Props & { page: Page; children: ReactNode }) {
  const t = copy[locale];
  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <Header
        locale={locale}
        page={page}
        labels={{
          approach: t.approach,
          about: t.about,
          work: t.work,
          nav: t.nav,
          contact: t.contact,
        }}
      />
      <main id="main">{children}</main>
      <footer>
        {page !== "contact" && (
          <div className="wrap section">
            <div>
              <small>Contact</small>
              <h2>{t.talk}</h2>
            </div>
            <div>
              {(["hire", "project"] as const).map((key) => (
                <a key={key} className="intent" href={`${url(locale, "contact")}#${key}`}>
                  {t[key]} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        )}
        <div className="wrap foot flex justify-between">
          <strong>Valentin Rocher</strong>
          <a href="#top">{t.back} ↑</a>
        </div>
      </footer>
    </>
  );
}
export function Selection({ locale, selected = false }: Props & { selected?: boolean }) {
  const t = copy[locale];
  return (
    <>
      {cases.slice(0, selected ? 3 : 5).map((id, i) => {
        const Heading = selected ? "h3" : "h2";
        return (
          <a className="feature" key={id} href={url(locale, id)}>
            <div>
              <small>
                0{i + 1} / {sources[id] ?? t.methodology}
              </small>
              <Heading>{t[`${id}Title`]}</Heading>
              {publication[id] === "draft" && <small className="draft">{t.draft}</small>}
              {!selected && <p>{t[`${id}Context`]}</p>}
              <span className="line">{t.read} ↗</span>
            </div>
            <Diagram story={id} t={t} />
          </a>
        );
      })}
    </>
  );
}
