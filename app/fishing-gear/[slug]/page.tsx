import { notFound } from "next/navigation";
import { GearTemplate } from "@/components/templates/gear-template";
import { buildMetadata } from "@/lib/seo";
import { gearPages, getGearPageBySlug } from "@/data/gear";
import { gearUrl } from "@/lib/routes";
import { LOCALES, Locale, t, getSlug } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateStaticParams() {
  return gearPages.map((g) => ({ slug: g.slug.en }));
}

type Params = { slug: string };

export function generateMetadata({ params }: { params: Params }): Metadata {
  const g = getGearPageBySlug(params.slug, "en");
  if (!g) return {};
  const alternates: Partial<Record<Locale | "x-default", string>> = {
    "x-default": gearUrl("en", getSlug(g.slug, "en")),
  };
  for (const l of LOCALES) alternates[l] = gearUrl(l, getSlug(g.slug, l));
  return buildMetadata({
    title: t(g.metaTitle, "en"),
    description: t(g.metaDescription, "en"),
    locale: "en",
    path: gearUrl("en", getSlug(g.slug, "en")),
    alternates,
    type: "article",
  });
}

export default function Page({ params }: { params: Params }) {
  const g = getGearPageBySlug(params.slug, "en");
  if (!g) return notFound();
  return <GearTemplate gear={g} locale="en" />;
}
