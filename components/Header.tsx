"use client";
import { Fragment, useState } from "react";
import { type Page, url } from "../content/site";
import type { Locale } from "../i18n/locales";
export function Header({
  locale,
  page,
  labels,
}: {
  locale: Locale;
  page: Page;
  labels: { about: string; approach: string; work: string; nav: string; contact: string };
}) {
  const [open, setOpen] = useState(false);
  return (
    <header className="wrap flex items-center justify-between" id="top">
      <a className="brand flex items-center gap-3" href={url(locale, "home")}>
        <svg width="44" height="32" viewBox="0 0 44 32" aria-hidden="true">
          <path
            fill="currentColor"
            d="M0 3h8l6 17 6-17h13c13 0 14 15 5 18l6 8h-10l-8-13h6a3 3 0 0 0 0-6h-6l-7 19H9Z"
          />
        </svg>
        Valentin Rocher
      </a>
      <nav
        aria-label={labels.nav}
        id="links"
        data-open={open}
        onClickCapture={() => setOpen(false)}
      >
        {(["work", "approach", "about", "contact"] as const).map((key) => (
          <a
            key={key}
            onKeyDown={(e) => {
              if (open && e.key === "Escape") {
                setOpen(false);
                document.querySelector<HTMLButtonElement>("header button")?.focus();
              }
            }}
            className={key === "contact" ? "menu" : undefined}
            aria-current={page === key ? "page" : undefined}
            href={url(locale, key)}
          >
            {labels[key]}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-7">
        <div className="lang flex gap-2">
          {(["fr", "en"] as const).map((l) => (
            <Fragment key={l}>
              {l === "en" && <span aria-hidden="true">/</span>}
              <a
                href={url(l, page)}
                lang={l}
                hrefLang={l}
                aria-current={locale === l ? "page" : undefined}
                onClick={(e) => {
                  e.currentTarget.hash = window.location.hash;
                }}
              >
                {l.toUpperCase()}
              </a>
            </Fragment>
          ))}
        </div>
        <a className="contact" href={url(locale, "contact")}>
          {labels.contact} <span aria-hidden="true">↗</span>
        </a>
        <button
          className="menu"
          type="button"
          aria-controls="links"
          aria-expanded={open}
          onClick={() => {
            setOpen(!open);
            if (!open)
              requestAnimationFrame(() =>
                document.querySelector<HTMLAnchorElement>("#links a")?.focus(),
              );
          }}
        >
          Menu {open ? "−" : "+"}
        </button>
      </div>
    </header>
  );
}
