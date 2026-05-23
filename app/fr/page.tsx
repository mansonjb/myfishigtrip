import { HomeV2Template } from "@/components/templates/home-v2-template";
import { buildMetadata } from "@/lib/seo";
import { getDict } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const dict = getDict("fr");
  return buildMetadata({
    title: "Your Fishing Trip — Préparez votre prochain voyage de pêche",
    description: dict.heroSubtitle,
    locale: "fr",
    path: "/fr",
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
  return <HomeV2Template locale="fr" />;
}
