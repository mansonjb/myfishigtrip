import { StaticTemplate } from "@/components/templates/static-template";
import { PrivacyContent, privacyTitle } from "@/components/templates/privacy-content";
import { buildMetadata } from "@/lib/seo";
import { privacyUrl } from "@/lib/routes";
import { LOCALES, Locale } from "@/lib/i18n";
import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  const alt: Partial<Record<Locale | "x-default", string>> = { "x-default": privacyUrl("en") };
  for (const l of LOCALES) alt[l] = privacyUrl(l);
  return buildMetadata({
    title: privacyTitle("fr"),
    description: "Politique de confidentialité.",
    locale: "fr",
    path: privacyUrl("fr"),
    alternates: alt,
  });
}

export default function Page() {
  return (
    <StaticTemplate locale="fr" title={privacyTitle("fr")} path={privacyUrl("fr")}>
      <PrivacyContent locale="fr" />
    </StaticTemplate>
  );
}
