import { absoluteUrl, siteUrl } from "./utils";
import { FAQ } from "@/types";
import { Locale } from "./i18n";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Your Fishing Trip",
    url: siteUrl(),
    logo: absoluteUrl("/logo.png"),
  };
}

export function websiteSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Your Fishing Trip",
    url: siteUrl(),
    inLanguage: locale,
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.url),
    })),
  };
}

export function faqSchema(faqs: FAQ[], locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question[locale] ?? f.question.en,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer[locale] ?? f.answer.en,
      },
    })),
  };
}

export function touristDestinationSchema(opts: {
  name: string;
  description: string;
  url: string;
  lat: number;
  lng: number;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.url),
    image: opts.image,
    geo: {
      "@type": "GeoCoordinates",
      latitude: opts.lat,
      longitude: opts.lng,
    },
  };
}

export function itemListSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: absoluteUrl(item.url),
    })),
  };
}
