import { notFound } from "next/navigation";
import { CountryTemplate } from "@/components/templates/country-template";
import { buildMetadata } from "@/lib/seo";
import { countries, getCountryBySlug } from "@/data/countries";
import { countryUrl } from "@/lib/routes";
import { LOCALES, Locale, t, getSlug } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateStaticParams() {
  return countries.map((c) => ({ country: c.slug.de ?? c.slug.en }));
}

type Params = { country: string };

export function generateMetadata({ params }: { params: Params }): Metadata {
  const c = getCountryBySlug(params.country, "de");
  if (!c) return {};
  const alt: Partial<Record<Locale | "x-default", string>> = {
    "x-default": countryUrl("en", getSlug(c.slug, "en")),
  };
  for (const l of LOCALES) alt[l] = countryUrl(l, getSlug(c.slug, l));
  return buildMetadata({
    title: t(c.metaTitle, "de"),
    description: t(c.metaDescription, "de"),
    locale: "de",
    path: countryUrl("de", getSlug(c.slug, "de")),
    alternates: alt,
    image: c.heroImage,
  });
}

export default function Page({ params }: { params: Params }) {
  const c = getCountryBySlug(params.country, "de");
  if (!c) return notFound();
  return <CountryTemplate country={c} locale="de" />;
}
