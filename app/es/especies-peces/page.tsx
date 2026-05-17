import { SpeciesListTemplate } from "@/components/templates/species-list-template";
import { buildMetadata } from "@/lib/seo";
import { speciesListUrl } from "@/lib/routes";
import { LOCALES, Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const alt: Partial<Record<Locale | "x-default", string>> = { "x-default": speciesListUrl("en") };
  for (const l of LOCALES) alt[l] = speciesListUrl(l);
  return buildMetadata({
    title: "Especies de pesca: viajes, temporadas y equipo",
    description: "Lubina, carpa, trucha, tarpón, lucio — dónde, cuándo y con qué equipo.",
    locale: "es",
    path: speciesListUrl("es"),
    alternates: alt,
  });
}

export default function Page() {
  return <SpeciesListTemplate locale="es" />;
}
