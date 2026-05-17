import { MapTemplate } from "@/components/templates/map-template";
import { buildMetadata } from "@/lib/seo";
import { mapUrl } from "@/lib/routes";
import { LOCALES, Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const alt: Partial<Record<Locale | "x-default", string>> = { "x-default": mapUrl("en") };
  for (const l of LOCALES) alt[l] = mapUrl(l);
  return buildMetadata({
    title: "Angelplatz-Karte — Finde deinen nächsten Spot",
    description: "Tausende Angelplätze auf einer interaktiven Karte. Filtere nach Land, Art und Fischart.",
    locale: "de",
    path: mapUrl("de"),
    alternates: alt,
  });
}

export default function Page() {
  return <MapTemplate locale="de" path={mapUrl("de")} />;
}
