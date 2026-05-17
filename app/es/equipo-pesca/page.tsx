import { GearListTemplate } from "@/components/templates/gear-list-template";
import { buildMetadata } from "@/lib/seo";
import { gearListUrl } from "@/lib/routes";
import { LOCALES, Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const alt: Partial<Record<Locale | "x-default", string>> = { "x-default": gearListUrl("en") };
  for (const l of LOCALES) alt[l] = gearListUrl(l);
  return buildMetadata({
    title: "Equipo de pesca — Checklists y guías",
    description: "Listas de equipo por viaje: surf, mosca, carpa, barco, lubina.",
    locale: "es",
    path: gearListUrl("es"),
    alternates: alt,
  });
}

export default function Page() {
  return <GearListTemplate locale="es" />;
}
