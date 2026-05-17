import { TripsListTemplate } from "@/components/templates/trips-list-template";
import { buildMetadata } from "@/lib/seo";
import { tripsListUrl } from "@/lib/routes";
import { LOCALES, Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const alt: Partial<Record<Locale | "x-default", string>> = { "x-default": tripsListUrl("en") };
  for (const l of LOCALES) alt[l] = tripsListUrl(l);
  return buildMetadata({
    title: "Angelreisen weltweit — Ziele und Plätze",
    description: "Entdecke die besten Angelziele: Portugal, Frankreich, Spanien, Marokko, Norwegen.",
    locale: "de",
    path: tripsListUrl("de"),
    alternates: alt,
  });
}

export default function Page() {
  return <TripsListTemplate locale="de" />;
}
