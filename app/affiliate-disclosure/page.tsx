import { StaticTemplate } from "@/components/templates/static-template";
import { DisclosureContent, disclosureTitle } from "@/components/templates/disclosure-content";
import { buildMetadata } from "@/lib/seo";
import { disclosureUrl } from "@/lib/routes";
import { LOCALES, Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const alternates: Partial<Record<Locale | "x-default", string>> = {
    "x-default": disclosureUrl("en"),
  };
  for (const l of LOCALES) alternates[l] = disclosureUrl(l);
  return buildMetadata({
    title: disclosureTitle("en"),
    description: "How Your Fishing Trip uses affiliate links.",
    locale: "en",
    path: disclosureUrl("en"),
    alternates,
  });
}

export default function Page() {
  return (
    <StaticTemplate locale="en" title={disclosureTitle("en")} path={disclosureUrl("en")}>
      <DisclosureContent locale="en" />
    </StaticTemplate>
  );
}
