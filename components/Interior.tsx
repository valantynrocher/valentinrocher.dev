import studyEn from "../content/access.en.json";
import studyFr from "../content/access.fr.json";
import { cases, type Page, profile, publication, type Story, sources, url } from "../content/site";
import type { Locale } from "../i18n/locales";
import { AccessStory } from "./case-005/AccessStory";
import seatsEn from "./case-005/en.json";
import seatsFr from "./case-005/fr.json";
import { Catalog } from "./case-006/Directory";
import catalogEn from "./case-006/en.json";
import catalogFr from "./case-006/fr.json";
import { Diagram } from "./Diagram";
import { copy, Frame, Selection, title } from "./Portfolio";

type Props = { locale: Locale };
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
function Paragraphs({ lines }: { lines: string[] }) {
  return lines.map((line) => <p key={line}>{line}</p>);
}

function AccessStudy({ locale }: Props) {
  const t = copy[locale];
  const study = locale === "fr" ? studyFr : studyEn;
  return (
    <>
      <h1>{t.accessTitle}</h1>
      <small>{study.subtitle}</small>
      <section className="spread intro">
        <div>
          <h2>{study.intro.heading}</h2>
          <p>{t.accessContext}</p>
          <Paragraphs lines={study.intro.paragraphs} />
          <a href="#demo" className="primary">
            {t.tryIt} ↓
          </a>
        </div>
        <div>
          <Diagram story="access" t={t} />
          <small>{t.fiction}</small>
        </div>
      </section>
      <section className="spread chapter">
        <h2>{study.role.heading}</h2>
        <div>
          <Paragraphs lines={study.role.paragraphs} />
        </div>
      </section>
      <section className="decisions">
        <h2>{study.choices}</h2>
        <ol>
          {study.decisions.map((decision, i) => (
            <li className="spread" key={decision.heading}>
              <h3>
                <small aria-hidden="true">0{i + 1}</small>
                {decision.heading}
              </h3>
              <div>
                <Paragraphs lines={decision.paragraphs} />
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section id="demo">
        <AccessStory labels={locale === "fr" ? seatsFr : seatsEn} />
      </section>
      <section className="spread chapter">
        <h2>{study.delivery}</h2>
        <div>
          <p>{study.lead}</p>
          <ul>
            {study.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <p>{study.billing}</p>
        </div>
      </section>
      <section className="spread chapter">
        <h2>{study.outcome.heading}</h2>
        <div>
          <Paragraphs lines={study.outcome.paragraphs} />
        </div>
      </section>
      <section className="choice">
        <h2>{study.lesson.heading}</h2>
        <Paragraphs lines={study.lesson.paragraphs} />
      </section>
    </>
  );
}

function ReferenceStudy({ locale }: Props) {
  const t = copy[locale];
  const labels = locale === "fr" ? catalogFr : catalogEn;
  return (
    <>
      <h1>{t.dataTitle}</h1>
      <section className="spread intro reference-intro">
        <div>
          <small>{t.dataNeedHeading}</small>
          <p>{t.dataContext}</p>
          <h2>{t.dataDesignHeading}</h2>
          <p>{t.dataProblem}</p>
          <a href="#demo" className="primary">
            {t.tryIt} →
          </a>
        </div>
        <figure className="reference-map" aria-label={t.dataFigure}>
          <div className="map-source">
            <small>{locale === "fr" ? "Départ" : "Starting point"}</small>
            <strong>04</strong>
            <span>{locale === "fr" ? "référentiels initiaux" : "initial references"}</span>
          </div>
          <div className="map-core">
            <i aria-hidden="true" />
            <strong>{locale === "fr" ? "Socle partagé" : "Shared foundation"}</strong>
            <small>
              {locale === "fr"
                ? "Définition · capacités · données"
                : "Definition · capabilities · data"}
            </small>
          </div>
          <div className="map-result">
            <small>
              {locale === "fr" ? "Neylia V2" : "Neylia V2"}
              <em>11</em>
            </small>
            <span>{locale === "fr" ? "référentiels" : "references"}</span>
          </div>
          <figcaption>{t.dataFigure}</figcaption>
        </figure>
      </section>
      <section className="spread chapter reference-chapter">
        <div>
          <small>{t.role}</small>
          <h2>{t.dataInitiativeHeading}</h2>
        </div>
        <div>
          <p>{t.dataChoice}</p>
        </div>
      </section>
      <section className="reference-model">
        <small>{t.dataModelHeading}</small>
        <p>{t.dataModelCopy}</p>
        <div className="model-separation">
          <div>
            <span>01</span>
            <strong>{t.definition}</strong>
            <small>{locale === "fr" ? "Type de référentiel" : "Reference type"}</small>
          </div>
          <div>
            <span>02</span>
            <strong>{locale === "fr" ? "Capacités" : "Capabilities"}</strong>
            <small>{locale === "fr" ? "Possibilités autorisées" : "Allowed functions"}</small>
          </div>
          <div>
            <span>03</span>
            <strong>{locale === "fr" ? "Données" : "Data"}</strong>
            <small>
              {locale === "fr" ? "Entrées communes ou client" : "Shared or client entries"}
            </small>
          </div>
        </div>
      </section>
      <section id="demo" className="reference-demo">
        <Catalog labels={labels} />
      </section>
      <section className="spread chapter reference-chapter">
        <div>
          <small>{t.outcome}</small>
          <h2>{t.dataResultHeading}</h2>
        </div>
        <div>
          <p>{t.dataResultCopy}</p>
          <p>{t.dataOutcome}</p>
        </div>
      </section>
      <section className="choice reference-lesson">
        <small>{t.dataEvolutionHeading}</small>
        <h2>{t.dataEvolutionHeading}</h2>
        <p>{t.dataEvolutionCopy}</p>
        <p>{t.dataLesson}</p>
      </section>
      <section className="reference-attribution">
        <h2>{t.proof}</h2>
        <dl>
          <div>
            <dt>{t.role}</dt>
            <dd>{t.dataRole}</dd>
          </div>
          <div>
            <dt>{t.contribution}</dt>
            <dd>{t.dataContribution}</dd>
          </div>
        </dl>
        <small>{t.permission}</small>
      </section>
    </>
  );
}

function DraftStudy({ locale, id }: Props & { id: Exclude<Story, "access"> }) {
  const t = copy[locale];
  return (
    <>
      <small>{sources[id] ?? t.methodology}</small>
      <h1>{title(id, t)}</h1>
      <div className="spread intro">
        <div>
          <small>{t.context}</small>
          <p>{t[`${id}Context`]}</p>
          <h2>{t.problem}</h2>
          <p>{t[`${id}Problem`]}</p>
          {id === "data" && (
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
    </>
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
      {publication[id] === "draft" && <small className="draft">{t.draft}</small>}
      {id === "access" ? (
        <AccessStudy locale={locale} />
      ) : id === "data" ? (
        <ReferenceStudy locale={locale} />
      ) : (
        <DraftStudy locale={locale} id={id} />
      )}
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
