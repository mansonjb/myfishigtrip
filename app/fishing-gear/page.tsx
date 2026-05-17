import { GearListTemplate } from "@/components/templates/gear-list-template";
import { buildMetadata } from "@/lib/seo";
import { gearListUrl } from "@/lib/routes";
import { LOCALES, Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const alternates: Partial<Record<Locale | "x-default", string>> = {
    "x-default": gearListUrl("en"),
  };
  for (const l of LOCALES) alternates[l] = gearListUrl(l);
  return buildMetadata({
    title: "Fishing Gear Checklists & Guides",
    description:
      "Trip-specific fishing gear checklists — surf, fly, carp, boat, sea bass, travel rods and a complete trip checklist.",
    locale: "en",
    path: gearListUrl("en"),
    alternates,
  });
}

export default function Page() {
  return <GearListTemplate locale="en" />;
}
