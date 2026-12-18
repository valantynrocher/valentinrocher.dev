import { getTranslations, setRequestLocale } from "next-intl/server";
import { Frame, metadata, Selection } from "../../components/Portfolio";
import { ProductLayers } from "../../components/ProductLayers";
import En from "../../content/en.mdx";
import Fr from "../../content/fr.mdx";
import { url } from "../../content/site";
import type { Locale } from "../../i18n/locales";

type Props = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: Props) {
  return metadata((await params).locale, "home");
}
export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const Approach = locale === "fr" ? Fr : En;
  return (
    <Frame locale={locale} page="home">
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
            <a className="line" href={url(locale, "approach")}>
              {t("method")} ↗
            </a>
          </div>
          <div className="pillars">
            <Approach />
          </div>
        </div>
      </section>
      <section className="wrap space" id="work">
        <small>02 / {t("work")}</small>
        <h2>
          {t("workTitle")}
          <em>.</em>
        </h2>
        <Selection locale={locale} selected />
        <a className="primary" href={url(locale, "work")}>
          {t("all")} →
        </a>
      </section>
      <section className="wrap bio">
        <small>03 / {t("about")}</small>
        <h3>{t("profileIntro")}</h3>
        <a className="line" href={url(locale, "about")}>
          {t("profile")} ↗
        </a>
      </section>
    </Frame>
  );
}
