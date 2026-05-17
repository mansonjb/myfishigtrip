import type { Metadata } from "next";
import { Locale, LOCALES, DEFAULT_LOCALE } from "@/types";
import { absoluteUrl, siteUrl } from "./utils";

export type AlternatesInput = Partial<Record<Locale | "x-default", string>>;

export function buildAlternates(input: AlternatesInput): {
  canonical?: string;
  languages: Record<string, string>;
} {
  const languages: Record<string, string> = {};
  for (const loc of LOCALES) {
    if (input[loc]) languages[loc] = absoluteUrl(input[loc]!);
  }
  if (input["x-default"]) languages["x-default"] = absoluteUrl(input["x-default"]!);
  return { languages };
}

type BuildMetadataOpts = {
  title: string;
  description: string;
  locale: Locale;
  path: string;
  alternates: AlternatesInput;
  image?: string;
  type?: "website" | "article";
};

const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  fr: "fr_FR",
  de: "de_DE",
  es: "es_ES",
};

export function buildMetadata(opts: BuildMetadataOpts): Metadata {
  const canonical = absoluteUrl(opts.path);
  const alternates = buildAlternates(opts.alternates);
  return {
    title: opts.title,
    description: opts.description,
    metadataBase: new URL(siteUrl()),
    alternates: {
      canonical,
      languages: alternates.languages,
    },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: canonical,
      siteName: "Your Fishing Trip",
      locale: OG_LOCALE[opts.locale],
      type: opts.type ?? "website",
      images: opts.image ? [{ url: opts.image }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: opts.image ? [opts.image] : undefined,
    },
    robots: { index: true, follow: true },
  };
}

export { DEFAULT_LOCALE };
