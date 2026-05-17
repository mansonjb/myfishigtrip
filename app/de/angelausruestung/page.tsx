import { GearListTemplate } from "@/components/templates/gear-list-template";
import { buildMetadata } from "@/lib/seo";
import { gearListUrl } from "@/lib/routes";
import { LOCALES, Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const alt: Partial<Record<Locale | "x-default", string>> = { "x-default": gearListUrl("en") };
  for (const l of LOCALES) alt[l] = gearListUrl(l);
  return buildMetadata({
    title: "Angelausrüstung — Checklisten und Guides",
    description: "Tackle-Checklisten für jede Reise: Brandung, Fliege, Karpfen, Boot, Wolfsbarsch.",
    locale: "de",
    path: gearListUrl("de"),
    alternates: alt,
  });
}

export default function Page() {
  return <GearListTemplate locale="de" />;
}
