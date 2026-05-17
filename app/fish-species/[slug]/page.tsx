import { notFound } from "next/navigation";
import { SpeciesTemplate } from "@/components/templates/species-template";
import { buildMetadata } from "@/lib/seo";
import { species, getSpeciesBySlug } from "@/data/species";
import { speciesUrl } from "@/lib/routes";
import { LOCALES, Locale, t, getSlug } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateStaticParams() {
  return species.map((s) => ({ slug: s.slug.en }));
}

type Params = { slug: string };

export function generateMetadata({ params }: { params: Params }): Metadata {
  const s = getSpeciesBySlug(params.slug, "en");
  if (!s) return {};
  const alternates: Partial<Record<Locale | "x-default", string>> = {
    "x-default": speciesUrl("en", getSlug(s.slug, "en")),
  };
  for (const l of LOCALES) alternates[l] = speciesUrl(l, getSlug(s.slug, l));
  return buildMetadata({
    title: t(s.metaTitle, "en"),
    description: t(s.metaDescription, "en"),
    locale: "en",
    path: speciesUrl("en", getSlug(s.slug, "en")),
    alternates,
    image: s.heroImage,
    type: "article",
  });
}

export default function Page({ params }: { params: Params }) {
  const s = getSpeciesBySlug(params.slug, "en");
  if (!s) return notFound();
  return <SpeciesTemplate fish={s} locale="en" />;
}
