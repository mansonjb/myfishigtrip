import { Locale } from "@/types";

export const SEGMENTS = {
  en: {
    trips: "fishing-trips",
    spots: "fishing-spots",
    gear: "fishing-gear",
    species: "fish-species",
    map: "map",
    about: "about",
    disclosure: "affiliate-disclosure",
    privacy: "privacy-policy",
  },
  fr: {
    trips: "voyages-peche",
    spots: "spots-peche",
    gear: "materiel-peche",
    species: "poissons",
    map: "carte",
    about: "a-propos",
    disclosure: "divulgation-affiliation",
    privacy: "politique-confidentialite",
  },
  de: {
    trips: "angelreisen",
    spots: "angelplaetze",
    gear: "angelausruestung",
    species: "fischarten",
    map: "karte",
    about: "ueber-uns",
    disclosure: "affiliate-offenlegung",
    privacy: "datenschutz",
  },
  es: {
    trips: "viajes-pesca",
    spots: "lugares-pesca",
    gear: "equipo-pesca",
    species: "especies-peces",
    map: "mapa",
    about: "sobre-nosotros",
    disclosure: "divulgacion-afiliacion",
    privacy: "politica-privacidad",
  },
} as const;

export type RouteKey = keyof typeof SEGMENTS["en"];

function prefix(locale: Locale): string {
  return locale === "en" ? "" : `/${locale}`;
}

export function localePath(locale: Locale, ...parts: string[]): string {
  const path = parts.filter(Boolean).join("/");
  const base = prefix(locale);
  return `${base}/${path}`.replace(/\/+/g, "/").replace(/\/$/, "") || "/";
}

export function tripsListUrl(locale: Locale): string {
  return localePath(locale, SEGMENTS[locale].trips);
}

export function countryUrl(locale: Locale, countrySlug: string): string {
  return localePath(locale, SEGMENTS[locale].trips, countrySlug);
}

export function spotsListUrl(locale: Locale): string {
  return localePath(locale, SEGMENTS[locale].spots);
}

export function spotUrl(
  locale: Locale,
  countrySlug: string,
  spotSlug: string
): string {
  return localePath(locale, SEGMENTS[locale].spots, countrySlug, spotSlug);
}

export function gearListUrl(locale: Locale): string {
  return localePath(locale, SEGMENTS[locale].gear);
}

export function gearUrl(locale: Locale, slug: string): string {
  return localePath(locale, SEGMENTS[locale].gear, slug);
}

export function speciesListUrl(locale: Locale): string {
  return localePath(locale, SEGMENTS[locale].species);
}

export function speciesUrl(locale: Locale, slug: string): string {
  return localePath(locale, SEGMENTS[locale].species, slug);
}

export function mapUrl(locale: Locale): string {
  return localePath(locale, SEGMENTS[locale].map);
}

export function homeUrl(locale: Locale): string {
  return prefix(locale) || "/";
}

export function aboutUrl(locale: Locale): string {
  return localePath(locale, SEGMENTS[locale].about);
}

export function disclosureUrl(locale: Locale): string {
  return localePath(locale, SEGMENTS[locale].disclosure);
}

export function privacyUrl(locale: Locale): string {
  return localePath(locale, SEGMENTS[locale].privacy);
}
