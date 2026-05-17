import { SpotsListTemplate } from "@/components/templates/spots-list-template";
import { buildMetadata } from "@/lib/seo";
import { spotsListUrl } from "@/lib/routes";
import { LOCALES, Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const alt: Partial<Record<Locale | "x-default", string>> = { "x-default": spotsListUrl("en") };
  for (const l of LOCALES) alt[l] = spotsListUrl(l);
  return buildMetadata({
    title: "Les meilleurs spots de pêche dans le monde",
    description: "Spots de pêche par destination, type et espèce — séjours, marées et matériel.",
    locale: "fr",
    path: spotsListUrl("fr"),
    alternates: alt,
  });
}

export default function Page() {
  return <SpotsListTemplate locale="fr" />;
}
