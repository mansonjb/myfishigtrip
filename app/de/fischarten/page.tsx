import { SpeciesListTemplate } from "@/components/templates/species-list-template";
import { buildMetadata } from "@/lib/seo";
import { speciesListUrl } from "@/lib/routes";
import { LOCALES, Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const alt: Partial<Record<Locale | "x-default", string>> = { "x-default": speciesListUrl("en") };
  for (const l of LOCALES) alt[l] = speciesListUrl(l);
  return buildMetadata({
    title: "Fischarten: Reisen, Saisons und Ausrüstung",
    description: "Wolfsbarsch, Karpfen, Forelle, Tarpun, Hecht — wo, wann und mit welcher Ausrüstung.",
    locale: "de",
    path: speciesListUrl("de"),
    alternates: alt,
  });
}

export default function Page() {
  return <SpeciesListTemplate locale="de" />;
}
