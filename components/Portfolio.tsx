import type { Metadata } from "next";
import type { ReactNode } from "react";
import en from "../content/en.json";
import fr from "../content/fr.json";
import { cases, indexable, type Page, profile, type Story, sources, url } from "../content/site";
import { type Locale, site } from "../i18n/locales";
import seatsEn from "./case-005/en.json";
import seatsFr from "./case-005/fr.json";
import { Seats } from "./case-005/Seats";
import { Catalog } from "./case-006/Directory";
import catalogEn from "./case-006/en.json";
import catalogFr from "./case-006/fr.json";
import { Diagram } from "./Diagram";
import { Header } from "./Header";
export const copy = { fr, en };
type Props = { locale: Locale };
function title(page: Page, t: typeof fr) {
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
      <small className="draft">{t.draft}</small>
      {cases.slice(0, selected ? 3 : 5).map((id, i) => {
        const Heading = selected ? "h3" : "h2";
        return (
          <a className="feature" key={id} href={url(locale, id)}>
            <div>
              <small>
                0{i + 1} / {sources[id] ?? t.methodology}
              </small>
              <Heading>{t[`${id}Title`]}</Heading>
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
function Resume({ locale }: Props) {
  const t = copy[locale];
  return (
    <div className="links">
      {(["fr", "en"] as const).map((l) =>
        profile.cv[l] ? (
          <a download key={l} href={profile.cv[l]}>
            {t.resume} · {l.toUpperCase()}
          </a>
        ) : (
          <small key={l}>
            {t.missing} · {l.toUpperCase()}
          </small>
        ),
      )}
    </div>
  );
}
function Profiles({ locale }: Props) {
  return (
    <div className="links">
      <a href={profile.github}>GitHub ↗</a>
      {profile.linkedin ? (
        <a href={profile.linkedin}>LinkedIn ↗</a>
      ) : (
        <small>LinkedIn · {copy[locale].pending}</small>
      )}
    </div>
  );
}
function About({ locale }: Props) {
  const t = copy[locale];
  return (
    <div className="spread">
      <div>
        {profile.portrait ? (
          <img src={profile.portrait} alt="Valentin Rocher" width="420" height="500" />
        ) : (
          <div className="portrait">
            <span aria-hidden="true">VR</span>
            <small>{t.portrait}</small>
          </div>
        )}
        <Profiles locale={locale} />
      </div>
      <div>
        <h2>{t.journey}</h2>
        <p>{t.experience}</p>
        <small>{t.dates}</small>
        <Resume locale={locale} />
        <h2>{t.skills}</h2>
        <p>{t.expertise}</p>
        <a className="line" href={url(locale, "approach")}>
          {t.method} ↗
        </a>
        <h2>{t.references}</h2>
        {profile.references.length ? (
          profile.references.map((r) => (
            <blockquote key={r.author}>
              {r.quote[locale]} — {r.author}
            </blockquote>
          ))
        ) : (
          <small>{t.pending}</small>
        )}
      </div>
    </div>
  );
}
function Contact({ locale }: Props) {
  const t = copy[locale];
  return (
    <>
      <small>
        {t.availability} · {t[profile.availability]}
      </small>
      {(["hire", "project"] as const).map((k) => (
        <section className="spread inquiry" key={k} id={k}>
          <div>
            <h2>{t[k]}</h2>
            {k === "hire" ? (
              <>
                <a className="line" href={url(locale, "about")}>
                  {t.profile} ↗
                </a>
                <Resume locale={locale} />
              </>
            ) : (
              <p>{t.expertise}</p>
            )}
          </div>
          <div>
            <h3>{t[`${k}Hint`]}</h3>
            <p>{t[`${k}Info`]}</p>
            {profile.email ? (
              <a
                className="primary"
                href={`mailto:${profile.email}?subject=${encodeURIComponent(t[`${k}Subject`])}`}
              >
                {profile.email} ↗
              </a>
            ) : (
              <small>{t.unavailable}</small>
            )}
          </div>
        </section>
      ))}
      <Profiles locale={locale} />
    </>
  );
}
function Method({ locale }: Props) {
  const t = copy[locale];
  return (
    <div className="spread method">
      <div>
        <small>{t.example}</small>
        <Diagram story="agents" t={t} />
        <a className="line" href={url(locale, "agents")}>
          {t.agentsTitle} ↗
        </a>
      </div>
      <div>
        {([1, 2, 3, 4, 5] as const).map((i) => (
          <section key={i}>
            <small>0{i} / 05</small>
            <h2>{t[`step${i}`]}</h2>
            <p>{t[`body${i}`]}</p>
          </section>
        ))}
        <a className="primary" href={`${url(locale, "access")}#demo`}>
          {t.tryIt} →
        </a>
      </div>
    </div>
  );
}
function Study({ locale, id }: Props & { id: Story }) {
  const t = copy[locale];
  const next = cases[(cases.indexOf(id) + 1) % cases.length];
  return (
    <article>
      <a className="line" href={url(locale, "work")}>
        ← {t.work}
      </a>
      <small className="draft">{t.draft}</small>
      <small>{sources[id] ?? t.methodology}</small>
      <h1>{title(id, t)}</h1>
      <div className="spread intro">
        <div>
          <small>{t.context}</small>
          <p>{t[`${id}Context`]}</p>
          <h2>{t.problem}</h2>
          <p>{t[`${id}Problem`]}</p>
          {(id === "access" || id === "data") && (
            <a href="#demo" className="primary">
              {t.tryIt} ↓
            </a>
          )}
        </div>
        <div>
          <Diagram story={id} t={t} />
          {id !== "budget" && <small>{t.fiction}</small>}
        </div>
      </div>
      <div className="choice">
        <small>{t.choice}</small>
        <p>{t[`${id}Choice`]}</p>
      </div>
      {id === "access" && (
        <section id="demo">
          <Seats labels={locale === "fr" ? seatsFr : seatsEn} />
        </section>
      )}
      {id === "data" && (
        <section id="demo">
          <Catalog labels={locale === "fr" ? catalogFr : catalogEn} />
        </section>
      )}
      <div className="spread evidence">
        <div>
          <small>{t.lesson}</small>
          <h2>{t[`${id}Lesson`]}</h2>
        </div>
        <div>
          <h3>{t.proof}</h3>
          <small>{t.verify}</small>
          <dl>
            {(["role", "contribution", "outcome"] as const).map((k) => (
              <div key={k}>
                <dt>{t[k]}</dt>
                <dd>
                  {k === "role"
                    ? t[`${id}Role`]
                    : k === "contribution"
                      ? t[`${id}Contribution`]
                      : t[`${id}Outcome`]}
                </dd>
              </div>
            ))}
          </dl>
          <small>{t.permission}</small>
        </div>
      </div>
      <a className="intent" href={url(locale, next)}>
        <div>
          <small>{t.next}</small>
          {title(next, t)}
        </div>{" "}
        →
      </a>
    </article>
  );
}
export function Interior({ page, locale }: Props & { page: Exclude<Page, "home"> }) {
  const t = copy[locale];
  const body = () => {
    switch (page) {
      case "work":
        return <Selection locale={locale} />;
      case "approach":
        return <Method locale={locale} />;
      case "about":
        return <About locale={locale} />;
      case "contact":
        return <Contact locale={locale} />;
      default:
        return <Study id={page} locale={locale} />;
    }
  };
  const intro = {
    work: t.workIntro,
    about: t.profileIntro,
    approach: t.methodIntro,
    contact: t.contactIntro,
  };
  return (
    <Frame page={page} locale={locale}>
      <div className="wrap interior">
        {page in intro && (
          <div className="lead">
            <small>Valentin Rocher / Product Builder</small>
            <h1>
              {title(page, t)}
              <em>.</em>
            </h1>
            <p>{intro[page as keyof typeof intro]}</p>
          </div>
        )}
        {body()}
      </div>
    </Frame>
  );
}
