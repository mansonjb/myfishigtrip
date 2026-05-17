import { notFound } from "next/navigation";
import { SpeciesTemplate } from "@/components/templates/species-template";
import { buildMetadata } from "@/lib/seo";
import { species, getSpeciesBySlug } from "@/data/species";
import { speciesUrl } from "@/lib/routes";
import { LOCALES, Locale, t, getSlug } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateStaticParams() {
  return species.map((s) => ({ slug: s.slug.es ?? s.slug.en }));
}

type Params = { slug: string };

export function generateMetadata({ params }: { params: Params }): Metadata {
  const s = getSpeciesBySlug(params.slug, "es");
  if (!s) return {};
  const alt: Partial<Record<Locale | "x-default", string>> = {
    "x-default": speciesUrl("en", getSlug(s.slug, "en")),
  };
  for (const l of LOCALES) alt[l] = speciesUrl(l, getSlug(s.slug, l));
  return buildMetadata({
    title: t(s.metaTitle, "es"),
    description: t(s.metaDescription, "es"),
    locale: "es",
    path: speciesUrl("es", getSlug(s.slug, "es")),
    alternates: alt,
    image: s.heroImage,
    type: "article",
  });
}

export default function Page({ params }: { params: Params }) {
  const s = getSpeciesBySlug(params.slug, "es");
  if (!s) return notFound();
  return <SpeciesTemplate fish={s} locale="es" />;
}
