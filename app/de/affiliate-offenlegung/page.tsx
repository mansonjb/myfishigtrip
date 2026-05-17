import { StaticTemplate } from "@/components/templates/static-template";
import { DisclosureContent, disclosureTitle } from "@/components/templates/disclosure-content";
import { buildMetadata } from "@/lib/seo";
import { disclosureUrl } from "@/lib/routes";
import { LOCALES, Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const alt: Partial<Record<Locale | "x-default", string>> = { "x-default": disclosureUrl("en") };
  for (const l of LOCALES) alt[l] = disclosureUrl(l);
  return buildMetadata({
    title: disclosureTitle("de"),
    description: "Affiliate-Offenlegung.",
    locale: "de",
    path: disclosureUrl("de"),
    alternates: alt,
  });
}

export default function Page() {
  return (
    <StaticTemplate locale="de" title={disclosureTitle("de")} path={disclosureUrl("de")}>
      <DisclosureContent locale="de" />
    </StaticTemplate>
  );
}
