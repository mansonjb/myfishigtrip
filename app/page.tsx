import { HomeTemplate } from "@/components/templates/home-template";
import { buildMetadata } from "@/lib/seo";
import { getDict } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const dict = getDict("en");
  return buildMetadata({
    title: "Your Fishing Trip — Plan Your Next Fishing Trip",
    description: dict.heroSubtitle,
    locale: "en",
    path: "/",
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
  return <HomeTemplate locale="en" />;
}
