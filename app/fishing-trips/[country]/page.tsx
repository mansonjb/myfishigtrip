import { notFound } from "next/navigation";
import { CountryTemplate } from "@/components/templates/country-template";
import { buildMetadata } from "@/lib/seo";
import { countries, getCountryBySlug } from "@/data/countries";
import { countryUrl } from "@/lib/routes";
import { LOCALES, Locale, t, getSlug } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateStaticParams() {
  return countries.map((c) => ({ country: c.slug.en }));
}

type Params = { country: string };

export function generateMetadata({ params }: { params: Params }): Metadata {
  const c = getCountryBySlug(params.country, "en");
  if (!c) return {};
  const alternates: Partial<Record<Locale | "x-default", string>> = {
    "x-default": countryUrl("en", getSlug(c.slug, "en")),
  };
  for (const l of LOCALES) alternates[l] = countryUrl(l, getSlug(c.slug, l));
  return buildMetadata({
    title: t(c.metaTitle, "en"),
    description: t(c.metaDescription, "en"),
    locale: "en",
    path: countryUrl("en", getSlug(c.slug, "en")),
    alternates,
    image: c.heroImage,
  });
}

export default function Page({ params }: { params: Params }) {
  const c = getCountryBySlug(params.country, "en");
  if (!c) return notFound();
  return <CountryTemplate country={c} locale="en" />;
}
