import { notFound } from "next/navigation";
import { SpotTemplate } from "@/components/templates/spot-template";
import { buildMetadata } from "@/lib/seo";
import { fishingSpots, getSpotBySlug } from "@/data/fishing-spots";
import { getCountryById, getCountryBySlug } from "@/data/countries";
import { spotUrl } from "@/lib/routes";
import { LOCALES, Locale, t, getSlug } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateStaticParams() {
  return fishingSpots.map((s) => {
    const c = getCountryById(s.countryId)!;
    return { country: c.slug.en, spot: s.slug.en };
  });
}

type Params = { country: string; spot: string };

export function generateMetadata({ params }: { params: Params }): Metadata {
  const c = getCountryBySlug(params.country, "en");
  if (!c) return {};
  const s = getSpotBySlug(params.country, params.spot, "en");
  if (!s) return {};

  const alternates: Partial<Record<Locale | "x-default", string>> = {
    "x-default": spotUrl("en", getSlug(c.slug, "en"), getSlug(s.slug, "en")),
  };
  for (const l of LOCALES) {
    alternates[l] = spotUrl(l, getSlug(c.slug, l), getSlug(s.slug, l));
  }

  return buildMetadata({
    title: t(s.metaTitle, "en"),
    description: t(s.metaDescription, "en"),
    locale: "en",
    path: spotUrl("en", getSlug(c.slug, "en"), getSlug(s.slug, "en")),
    alternates,
    image: s.heroImage,
    type: "article",
  });
}

export default function Page({ params }: { params: Params }) {
  const c = getCountryBySlug(params.country, "en");
  if (!c) return notFound();
  const s = getSpotBySlug(params.country, params.spot, "en");
  if (!s) return notFound();
  return <SpotTemplate spot={s} country={c} locale="en" />;
}
