import { MapTemplate } from "@/components/templates/map-template";
import { buildMetadata } from "@/lib/seo";
import { mapUrl } from "@/lib/routes";
import { LOCALES, Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const alt: Partial<Record<Locale | "x-default", string>> = { "x-default": mapUrl("en") };
  for (const l of LOCALES) alt[l] = mapUrl(l);
  return buildMetadata({
    title: "Carte des spots de pêche — Trouvez votre prochain spot",
    description: "Des milliers de spots de pêche sur une carte interactive. Filtres par pays, type et espèce.",
    locale: "fr",
    path: mapUrl("fr"),
    alternates: alt,
  });
}

export default function Page() {
  return <MapTemplate locale="fr" path={mapUrl("fr")} />;
}
