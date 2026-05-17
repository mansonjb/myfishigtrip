import { TripsListTemplate } from "@/components/templates/trips-list-template";
import { buildMetadata } from "@/lib/seo";
import { tripsListUrl } from "@/lib/routes";
import { LOCALES, Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const alt: Partial<Record<Locale | "x-default", string>> = { "x-default": tripsListUrl("en") };
  for (const l of LOCALES) alt[l] = tripsListUrl(l);
  return buildMetadata({
    title: "Viajes de pesca en el mundo — Destinos y lugares",
    description: "Descubre los mejores destinos de pesca: Portugal, Francia, España, Marruecos, Noruega.",
    locale: "es",
    path: tripsListUrl("es"),
    alternates: alt,
  });
}

export default function Page() {
  return <TripsListTemplate locale="es" />;
}
