import { fishingSpots } from "@/data/fishing-spots";
import { getCountryById } from "@/data/countries";
import { getSlug, Locale } from "./i18n";
import { spotUrl } from "./routes";

export type CuratedMarker = {
  id: string;
  lat: number;
  lng: number;
  name: string;
  country: string;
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
        source: "curated" as const,
        href: m.href,
      },
    })),
  };
}
