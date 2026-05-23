import { HomeV2Template } from "@/components/templates/home-v2-template";
import { buildMetadata } from "@/lib/seo";
import { getDict } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const dict = getDict("es");
  return buildMetadata({
    title: "Your Fishing Trip — Planifica tu próximo viaje de pesca",
    description: dict.heroSubtitle,
    locale: "es",
    path: "/es",
    alternates: {
      en: "/",
      fr: "/fr",
      de: "/de",
      es: "/es",
      "x-default": "/",
    },
  });
}

export default function Page() {
  return <HomeV2Template locale="es" />;
}
