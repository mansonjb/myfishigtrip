import { TripsListTemplate } from "@/components/templates/trips-list-template";
import { buildMetadata } from "@/lib/seo";
import { tripsListUrl } from "@/lib/routes";
import { LOCALES, Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const alternates: Partial<Record<Locale | "x-default", string>> = {
    "x-default": tripsListUrl("en"),
  };
  for (const l of LOCALES) alternates[l] = tripsListUrl(l);
  return buildMetadata({
    title: "Fishing Trips Around the World — Destinations & Spots",
    description:
      "Discover top fishing destinations: Portugal, France, Spain, Morocco, Norway. Plan with spots, seasons, gear and stays.",
    locale: "en",
    path: tripsListUrl("en"),
    alternates,
  });
}

export default function Page() {
  return <TripsListTemplate locale="en" />;
}
