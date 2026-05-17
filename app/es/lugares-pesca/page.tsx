import { SpotsListTemplate } from "@/components/templates/spots-list-template";
import { buildMetadata } from "@/lib/seo";
import { spotsListUrl } from "@/lib/routes";
import { LOCALES, Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const alt: Partial<Record<Locale | "x-default", string>> = { "x-default": spotsListUrl("en") };
  for (const l of LOCALES) alt[l] = spotsListUrl(l);
  return buildMetadata({
    title: "Los mejores lugares de pesca del mundo",
    description: "Lugares por destino, tipo de pesca y especie — alojamientos, mareas y equipo.",
    locale: "es",
    path: spotsListUrl("es"),
    alternates: alt,
  });
}

export default function Page() {
  return <SpotsListTemplate locale="es" />;
}
