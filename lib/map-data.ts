import { fishingSpots } from "@/data/fishing-spots";
import { getCountryById } from "@/data/countries";
import { getSlug, Locale } from "./i18n";
import { spotUrl } from "./routes";

// countryId from our data → ISO2 (matches the OSM dataset's `country` field)
export const COUNTRY_ID_TO_ISO: Record<string, string> = {
  portugal: "PT",
  morocco: "MA",
  france: "FR",
  spain: "ES",
  norway: "NO",
};

export const ISO_TO_LABEL: Record<string, string> = {
  US: "United States",
  FR: "France",
  PT: "Portugal",
  ES: "Spain",
  MA: "Morocco",
  NO: "Norway",
  GB: "United Kingdom",
  IE: "Ireland",
  DE: "Germany",
  IT: "Italy",
};

// Ordered list shown in the filter UI
export const FILTER_COUNTRIES: Array<{ code: string; label: string; flag: string }> = [
  { code: "US", label: "United States", flag: "🇺🇸" },
  { code: "FR", label: "France", flag: "🇫🇷" },
  { code: "GB", label: "United Kingdom", flag: "🇬🇧" },
  { code: "DE", label: "Germany", flag: "🇩🇪" },
  { code: "NO", label: "Norway", flag: "🇳🇴" },
  { code: "IT", label: "Italy", flag: "🇮🇹" },
  { code: "PT", label: "Portugal", flag: "🇵🇹" },
  { code: "ES", label: "Spain", flag: "🇪🇸" },
  { code: "IE", label: "Ireland", flag: "🇮🇪" },
  { code: "MA", label: "Morocco", flag: "🇲🇦" },
];

export type CuratedMarker = {
  id: string;
  lat: number;
  lng: number;
  name: string;
  country: string;
  countryCode: string | null;
  href: string;
};

export function buildCuratedMarkers(locale: Locale): CuratedMarker[] {
  return fishingSpots.map((s) => {
    const country = getCountryById(s.countryId)!;
    return {
      id: `curated-${s.id}`,
      lat: s.coordinates.lat,
      lng: s.coordinates.lng,
      name: s.name[locale] ?? s.name.en,
      country: country.name[locale] ?? country.name.en,
      countryCode: COUNTRY_ID_TO_ISO[s.countryId] ?? null,
      href: spotUrl(locale, getSlug(country.slug, locale), getSlug(s.slug, locale)),
    };
  });
}

export function curatedAsGeoJSON(markers: CuratedMarker[]) {
  return {
    type: "FeatureCollection" as const,
    features: markers.map((m) => ({
      type: "Feature" as const,
      geometry: {
        type: "Point" as const,
        coordinates: [m.lng, m.lat] as [number, number],
      },
      properties: {
        id: m.id,
        name: m.name,
        country: m.country,
        countryCode: m.countryCode,
        source: "curated" as const,
        href: m.href,
      },
    })),
  };
}
