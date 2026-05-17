import { SpeciesListTemplate } from "@/components/templates/species-list-template";
import { buildMetadata } from "@/lib/seo";
import { speciesListUrl } from "@/lib/routes";
import { LOCALES, Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const alternates: Partial<Record<Locale | "x-default", string>> = {
    "x-default": speciesListUrl("en"),
  };
  for (const l of LOCALES) alternates[l] = speciesListUrl(l);
  return buildMetadata({
    title: "Fish Species: Best Trips, Seasons & Gear",
    description:
      "Sea bass, carp, trout, tarpon, pike — where to find them, when to go and the gear that works.",
    locale: "en",
    path: speciesListUrl("en"),
    alternates,
  });
}

export default function Page() {
  return <SpeciesListTemplate locale="en" />;
}
