import { SpotsListTemplate } from "@/components/templates/spots-list-template";
import { buildMetadata } from "@/lib/seo";
import { spotsListUrl } from "@/lib/routes";
import { LOCALES, Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const alternates: Partial<Record<Locale | "x-default", string>> = {
    "x-default": spotsListUrl("en"),
  };
  for (const l of LOCALES) alternates[l] = spotsListUrl(l);
  return buildMetadata({
    title: "Best Fishing Spots Around the World",
    description:
      "Browse fishing spots by destination, fishing type and species. Spots, stays, tides and gear in one place.",
    locale: "en",
    path: spotsListUrl("en"),
    alternates,
  });
}

export default function Page() {
  return <SpotsListTemplate locale="en" />;
}
