import { StaticTemplate } from "@/components/templates/static-template";
import { AboutContent, aboutTitle } from "@/components/templates/about-content";
import { buildMetadata } from "@/lib/seo";
import { aboutUrl } from "@/lib/routes";
import { LOCALES, Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const alt: Partial<Record<Locale | "x-default", string>> = { "x-default": aboutUrl("en") };
  for (const l of LOCALES) alt[l] = aboutUrl(l);
  return buildMetadata({
    title: aboutTitle("de"),
    description: "Über Your Fishing Trip.",
    locale: "de",
    path: aboutUrl("de"),
    alternates: alt,
  });
}

export default function Page() {
  return (
    <StaticTemplate locale="de" title={aboutTitle("de")} path={aboutUrl("de")}>
      <AboutContent locale="de" />
    </StaticTemplate>
  );
}
