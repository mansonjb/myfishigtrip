import { MapTemplate } from "@/components/templates/map-template";
import { buildMetadata } from "@/lib/seo";
import { mapUrl } from "@/lib/routes";
import { LOCALES, Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const alt: Partial<Record<Locale | "x-default", string>> = { "x-default": mapUrl("en") };
  for (const l of LOCALES) alt[l] = mapUrl(l);
  return buildMetadata({
    title: "Mapa de lugares de pesca — Encuentra tu próximo lugar",
    description: "Miles de lugares de pesca en un mapa interactivo. Filtra por país, tipo y especie.",
    locale: "es",
    path: mapUrl("es"),
    alternates: alt,
  });
}

export default function Page() {
  return <MapTemplate locale="es" path={mapUrl("es")} />;
}
