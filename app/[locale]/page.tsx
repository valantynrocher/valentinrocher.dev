import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Header } from "../../components/Header";
import { ProductLayers } from "../../components/ProductLayers";
import En from "../../content/en.mdx";
import Fr from "../../content/fr.mdx";
import { type Locale, site } from "../../i18n/locales";

type Props = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return {
    metadataBase: new URL(site),
    title: "Valentin Rocher — Product Builder",
    description: t("description"),
    alternates: { canonical: `/${locale}`, languages: { fr: "/fr", en: "/en" } },
    robots: { index: false },
  };
}
export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const Approach = locale === "fr" ? Fr : En;
  return (
    <>
      <a className="skip" href="#main">
        {t("skip")}
      </a>
      <Header
        locale={locale}
        labels={{ approach: t("approach"), work: t("work"), nav: t("nav"), contact: t("contact") }}
      />
      <main id="main">
        <section className="hero wrap">
          <div>
            <h1>
              Product
              <br />
              Builder
              <span className="star" aria-hidden="true">
                {Array.from({ length: 6 }, (_, i) => (
                  <i key={i.toString()} style={{ transform: `rotate(${i * 30}deg)` }} />
                ))}
              </span>
            </h1>
            <p>{t("promise")}</p>
            <div className="actions flex items-center">
              <a className="primary" href="#work">
                {t("view")} <span aria-hidden="true">↓</span>
              </a>
              <a href="#approach">
                {t("method")} <span aria-hidden="true">↘</span>
              </a>
            </div>
          </div>
          <ProductLayers
            labels={{
              need: t("need"),
              rules: t("rules"),
              code: t("code"),
              product: t("product"),
              layers: t("layers"),
              assembled: t("assembled"),
              assemble: t("assemble"),
              separate: t("separate"),
              pauseMotion: t("pauseMotion"),
              resumeMotion: t("resumeMotion"),
              illustration: t("illustration"),
            }}
          />
        </section>
        <section className="dark" id="approach">
          <div className="wrap section">
            <div>
              <small>01 / {t("approach")}</small>
              <h2>
                {t("approachTitle")}
                <em>.</em>
              </h2>
            </div>
            <div className="pillars">
              <Approach />
            </div>
          </div>
        </section>
        <section id="work" className="wrap section">
          <div>
            <small>02 / {t("work")}</small>
            <h2>
              {t("workTitle")}
              <em>.</em>
            </h2>
          </div>
          <div>
            <small>{t("draft")}</small>
            {(["first", "second", "third"] as const).map((k) => (
              <h3 key={k}>{t(k)}</h3>
            ))}
          </div>
        </section>
      </main>
      <footer id="contact">
        <div className="wrap section">
          <div>
            <small>03 / Contact</small>
            <h2>{t("talk")}</h2>
          </div>
          <div>
            {(["hire", "project"] as const).map((k) => (
              <details key={k} name="intent">
                <summary>{t(k)}</summary>
                <p>{t(`${k}Hint`)}</p>
                <small>{t("unavailable")}</small>
              </details>
            ))}
          </div>
        </div>
        <div className="wrap foot flex justify-between">
          <strong>Valentin Rocher</strong>
          <a href="#top">{t("back")} ↑</a>
        </div>
      </footer>
    </>
  );
}
