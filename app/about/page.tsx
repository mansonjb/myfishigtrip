import { StaticTemplate } from "@/components/templates/static-template";
import { AboutContent, aboutTitle } from "@/components/templates/about-content";
import { buildMetadata } from "@/lib/seo";
import { aboutUrl } from "@/lib/routes";
import { LOCALES, Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const alternates: Partial<Record<Locale | "x-default", string>> = {
    "x-default": aboutUrl("en"),
  };
  for (const l of LOCALES) alternates[l] = aboutUrl(l);
  return buildMetadata({
    title: aboutTitle("en"),
    description: "About Your Fishing Trip — a specialized trip planner for traveling anglers.",
    locale: "en",
    path: aboutUrl("en"),
    alternates,
  });
}

export default function Page() {
  return (
    <StaticTemplate locale="en" title={aboutTitle("en")} path={aboutUrl("en")}>
      <AboutContent locale="en" />
    </StaticTemplate>
  );
}
