import { TripsListTemplate } from "@/components/templates/trips-list-template";
import { buildMetadata } from "@/lib/seo";
import { tripsListUrl } from "@/lib/routes";
import { LOCALES, Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const alt: Partial<Record<Locale | "x-default", string>> = { "x-default": tripsListUrl("en") };
  for (const l of LOCALES) alt[l] = tripsListUrl(l);
  return buildMetadata({
    title: "Voyages de pêche dans le monde — Destinations et spots",
    description: "Découvrez les meilleures destinations de pêche : Portugal, France, Espagne, Maroc, Norvège.",
    locale: "fr",
    path: tripsListUrl("fr"),
    alternates: alt,
  });
}

export default function Page() {
  return <TripsListTemplate locale="fr" />;
}
