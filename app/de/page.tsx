import { HomeV2Template } from "@/components/templates/home-v2-template";
import { buildMetadata } from "@/lib/seo";
import { getDict } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const dict = getDict("de");
  return buildMetadata({
    title: "Your Fishing Trip — Plane deine nächste Angelreise",
    description: dict.heroSubtitle,
    locale: "de",
    path: "/de",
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
  return <HomeV2Template locale="de" />;
}
