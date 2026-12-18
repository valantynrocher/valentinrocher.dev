import type { Locale } from "../i18n/locales";
export const cases = ["access", "data", "agents", "modules", "budget"] as const;
export type Story = (typeof cases)[number];
export const publication = {
  access: "approved",
  data: "draft",
  agents: "draft",
  modules: "draft",
  budget: "draft",
} as const satisfies Record<Story, "approved" | "draft">;
export const sources = {
  access: "Neylia V2",
  data: "Neylia V1 / V2",
  agents: null,
  modules: "Innovance",
  budget: "Innovance",
};
export const paths = {
  home: { fr: "", en: "" },
  work: { fr: "realisations", en: "work" },
  approach: { fr: "approche", en: "approach" },
  about: { fr: "a-propos", en: "about" },
  contact: { fr: "contact", en: "contact" },
  access: { fr: "realisations/libre-service", en: "work/self-service" },
  data: { fr: "realisations/referentiels", en: "work/reference-data" },
  agents: { fr: "realisations/agents-ia", en: "work/ai-agents" },
  modules: { fr: "realisations/modules", en: "work/modules" },
  budget: { fr: "realisations/budget", en: "work/budget" },
};
export type Page = keyof typeof paths;
export const pages = Object.keys(paths) as Page[];
export function url(locale: Locale, page: Page) {
  return ["", locale, paths[page][locale]].join("/").replace(/\/$/, "");
}
export const profile = {
  github: "https://github.com/valantynrocher",
  linkedin: null as string | null,
  email: null as string | null,
  availability: "unknown" as "unknown" | "open" | "closed",
  portrait: null as string | null,
  cv: { fr: null, en: null } as Record<Locale, string | null>,
  references: [] as { author: string; quote: Record<Locale, string> }[],
};
export const indexable = false;
