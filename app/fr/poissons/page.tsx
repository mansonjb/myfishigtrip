import { SpeciesListTemplate } from "@/components/templates/species-list-template";
import { buildMetadata } from "@/lib/seo";
import { speciesListUrl } from "@/lib/routes";
import { LOCALES, Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const alt: Partial<Record<Locale | "x-default", string>> = { "x-default": speciesListUrl("en") };
  for (const l of LOCALES) alt[l] = speciesListUrl(l);
  return buildMetadata({
    title: "Espèces de poisson : voyages, saisons et matériel",
    description: "Bar, carpe, truite, tarpon, brochet — où, quand et avec quel matériel.",
    locale: "fr",
    path: speciesListUrl("fr"),
    alternates: alt,
  });
}

export default function Page() {
  return <SpeciesListTemplate locale="fr" />;
}
