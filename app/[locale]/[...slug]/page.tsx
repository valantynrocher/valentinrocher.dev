import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Interior } from "../../../components/Interior";
import { metadata } from "../../../components/Portfolio";
import { pages, paths } from "../../../content/site";
import type { Locale } from "../../../i18n/locales";

type Params = { locale: Locale; slug: string[] };
export const dynamicParams = false;
export function generateStaticParams({ params: { locale } }: { params: { locale: string } }) {
  if (locale !== "fr" && locale !== "en") return [];
  return pages.filter((p) => p !== "home").map((p) => ({ slug: paths[p][locale].split("/") }));
}
function resolve({ locale, slug }: Params) {
  const page = pages.find((p) => paths[p][locale] === slug.join("/"));
  if (!page || page === "home") notFound();
  return page;
}
export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const p = await params;
  return metadata(p.locale, resolve(p));
}
export default async function Page({ params }: { params: Promise<Params> }) {
  const p = await params;
  setRequestLocale(p.locale);
  return <Interior locale={p.locale} page={resolve(p)} />;
}
