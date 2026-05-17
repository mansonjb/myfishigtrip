import { MapTemplate } from "@/components/templates/map-template";
import { buildMetadata } from "@/lib/seo";
import { mapUrl } from "@/lib/routes";
import { LOCALES, Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const alt: Partial<Record<Locale | "x-default", string>> = { "x-default": mapUrl("en") };
  for (const l of LOCALES) alt[l] = mapUrl(l);
  return buildMetadata({
    title: "Fishing Spots Map — Find Your Next Spot",
    description:
      "Browse thousands of fishing spots worldwide on an interactive map. Filter by country, fishing type and species.",
    locale: "en",
    path: mapUrl("en"),
    alternates: alt,
  });
}

export default function Page() {
  return <MapTemplate locale="en" path={mapUrl("en")} />;
}
