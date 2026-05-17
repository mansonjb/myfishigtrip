import { StaticTemplate } from "@/components/templates/static-template";
import { PrivacyContent, privacyTitle } from "@/components/templates/privacy-content";
import { buildMetadata } from "@/lib/seo";
import { privacyUrl } from "@/lib/routes";
import { LOCALES, Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const alternates: Partial<Record<Locale | "x-default", string>> = {
    "x-default": privacyUrl("en"),
  };
  for (const l of LOCALES) alternates[l] = privacyUrl(l);
  return buildMetadata({
    title: privacyTitle("en"),
    description: "Privacy policy for Your Fishing Trip.",
    locale: "en",
    path: privacyUrl("en"),
    alternates,
  });
}

export default function Page() {
  return (
    <StaticTemplate locale="en" title={privacyTitle("en")} path={privacyUrl("en")}>
      <PrivacyContent locale="en" />
    </StaticTemplate>
  );
}
