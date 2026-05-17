import type { MetadataRoute } from "next";
import { LOCALES, Locale, getSlug } from "@/lib/i18n";
import { countries } from "@/data/countries";
import { fishingSpots } from "@/data/fishing-spots";
import { species } from "@/data/species";
import { gearPages } from "@/data/gear";
import {
  homeUrl,
  tripsListUrl,
  spotsListUrl,
  gearListUrl,
  speciesListUrl,
  aboutUrl,
  disclosureUrl,
  privacyUrl,
  countryUrl,
  spotUrl,
  gearUrl,
  speciesUrl,
  mapUrl,
} from "@/lib/routes";
import { absoluteUrl } from "@/lib/utils";

function alternatesFor(byLocale: Record<Locale, string>) {
  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[l] = absoluteUrl(byLocale[l]);
  languages["x-default"] = absoluteUrl(byLocale.en);
  return { languages };
}

function entryByLocale(
  byLocale: Record<Locale, string>,
  changeFrequency: "weekly" | "monthly" = "weekly",
  priority = 0.7
): MetadataRoute.Sitemap {
  return LOCALES.map((l) => ({
    url: absoluteUrl(byLocale[l]),
    lastModified: new Date(),
    changeFrequency,
    priority,
    alternates: alternatesFor(byLocale),
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  const collect = (byLocale: Record<Locale, string>, freq?: "weekly" | "monthly", prio?: number) => {
    entries.push(...entryByLocale(byLocale, freq, prio));
  };

  // Home + main lists
  collect({ en: homeUrl("en"), fr: homeUrl("fr"), de: homeUrl("de"), es: homeUrl("es") }, "weekly", 1);
  collect({ en: mapUrl("en"), fr: mapUrl("fr"), de: mapUrl("de"), es: mapUrl("es") }, "weekly", 0.9);
  collect({ en: tripsListUrl("en"), fr: tripsListUrl("fr"), de: tripsListUrl("de"), es: tripsListUrl("es") });
  collect({ en: spotsListUrl("en"), fr: spotsListUrl("fr"), de: spotsListUrl("de"), es: spotsListUrl("es") });
  collect({ en: gearListUrl("en"), fr: gearListUrl("fr"), de: gearListUrl("de"), es: gearListUrl("es") });
  collect({ en: speciesListUrl("en"), fr: speciesListUrl("fr"), de: speciesListUrl("de"), es: speciesListUrl("es") });

  // Countries
  for (const c of countries) {
    collect({
      en: countryUrl("en", getSlug(c.slug, "en")),
      fr: countryUrl("fr", getSlug(c.slug, "fr")),
      de: countryUrl("de", getSlug(c.slug, "de")),
      es: countryUrl("es", getSlug(c.slug, "es")),
    });
  }

  // Spots
  for (const s of fishingSpots) {
    const c = countries.find((x) => x.id === s.countryId);
    if (!c) continue;
    collect({
      en: spotUrl("en", getSlug(c.slug, "en"), getSlug(s.slug, "en")),
      fr: spotUrl("fr", getSlug(c.slug, "fr"), getSlug(s.slug, "fr")),
      de: spotUrl("de", getSlug(c.slug, "de"), getSlug(s.slug, "de")),
      es: spotUrl("es", getSlug(c.slug, "es"), getSlug(s.slug, "es")),
    });
  }

  // Gear
  for (const g of gearPages) {
    collect({
      en: gearUrl("en", getSlug(g.slug, "en")),
      fr: gearUrl("fr", getSlug(g.slug, "fr")),
      de: gearUrl("de", getSlug(g.slug, "de")),
      es: gearUrl("es", getSlug(g.slug, "es")),
    });
  }

  // Species
  for (const sp of species) {
    collect({
      en: speciesUrl("en", getSlug(sp.slug, "en")),
      fr: speciesUrl("fr", getSlug(sp.slug, "fr")),
      de: speciesUrl("de", getSlug(sp.slug, "de")),
      es: speciesUrl("es", getSlug(sp.slug, "es")),
    });
  }

  // Static pages
  collect({ en: aboutUrl("en"), fr: aboutUrl("fr"), de: aboutUrl("de"), es: aboutUrl("es") }, "monthly", 0.3);
  collect({ en: disclosureUrl("en"), fr: disclosureUrl("fr"), de: disclosureUrl("de"), es: disclosureUrl("es") }, "monthly", 0.2);
  collect({ en: privacyUrl("en"), fr: privacyUrl("fr"), de: privacyUrl("de"), es: privacyUrl("es") }, "monthly", 0.2);

  return entries;
}
