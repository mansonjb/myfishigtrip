export type Locale = "en" | "de" | "fr" | "es";

export const LOCALES: Locale[] = ["en", "de", "fr", "es"];
export const DEFAULT_LOCALE: Locale = "en";

export type LocalizedString = {
  en: string;
  de?: string;
  fr?: string;
  es?: string;
};

export type LocalizedSlug = {
  en: string;
  de?: string;
  fr?: string;
  es?: string;
};

export type FishingType =
  | "fly"
  | "carp"
  | "sea"
  | "surfcasting"
  | "predator"
  | "bass"
  | "pike"
  | "trout"
  | "big-game"
  | "boat"
  | "shore";

export type Environment =
  | "sea"
  | "river"
  | "lake"
  | "estuary"
  | "shore"
  | "boat";

export type Difficulty = "beginner" | "intermediate" | "advanced";

export type Country = {
  id: string;
  slug: LocalizedSlug;
  name: LocalizedString;
  continent: string;
  intro: LocalizedString;
  bestSeason: LocalizedString;
  fishingTypes: FishingType[];
  mainSpecies: string[];
  licenseInfo?: LocalizedString;
  heroImage?: string;
  metaTitle: LocalizedString;
  metaDescription: LocalizedString;
};

export type Stay = {
  name: string;
  type: "hotel" | "house" | "lodge" | "camping" | "apartment";
  distanceFromSpotKm?: number;
  affiliateUrl?: string;
  priceLevel?: "budget" | "mid-range" | "premium";
  description?: LocalizedString;
};

export type Place = {
  name: string;
  type: "restaurant" | "tackle_shop" | "boat_rental" | "charter" | "parking";
  distanceFromSpotKm?: number;
  url?: string;
  mapsUrl?: string;
  description?: LocalizedString;
};

export type GearItem = {
  name: LocalizedString;
  category: string;
  reason: LocalizedString;
  priority: "essential" | "recommended" | "optional";
  fishingType?: string;
  amazonAffiliateUrl?: string;
  imageUrl?: string;
  priceRange?: string;
};

export type FAQ = {
  question: LocalizedString;
  answer: LocalizedString;
};

export type Stay22Location = {
  label: string;
  lat: number;
  lng: number;
};

export type FishingSpot = {
  id: string;
  slug: LocalizedSlug;
  name: LocalizedString;
  countryId: string;
  region: LocalizedString;
  coordinates: { lat: number; lng: number };
  fishingTypes: FishingType[];
  species: string[];
  environment: Environment;
  difficulty: Difficulty;
  bestMonths: string[];
  tideDependent: boolean;
  licenseRequired: boolean;
  familyFriendly?: boolean;
  nearestCity?: LocalizedString;
  nearestAirport?: LocalizedString;
  shortDescription: LocalizedString;
  longDescription: LocalizedString;
  bestTimeToFish: LocalizedString;
  tideInfo?: LocalizedString;
  licenseInfo?: LocalizedString;
  suggestedItinerary: LocalizedString;
  nearbyStays: Stay[];
  nearbyRestaurants: Place[];
  tackleShops: Place[];
  boatRentals: Place[];
  gearChecklist: GearItem[];
  faqs: FAQ[];
  stay22Location: Stay22Location;
  heroImage?: string;
  metaTitle: LocalizedString;
  metaDescription: LocalizedString;
};

export type FishSpecies = {
  id: string;
  slug: LocalizedSlug;
  name: LocalizedString;
  description: LocalizedString;
  bestDestinations: string[];
  bestSeason: LocalizedString;
  recommendedGear: GearItem[];
  heroImage?: string;
  metaTitle: LocalizedString;
  metaDescription: LocalizedString;
};

export type GearPage = {
  id: string;
  slug: LocalizedSlug;
  title: LocalizedString;
  intro: LocalizedString;
  essential: GearItem[];
  recommended: GearItem[];
  optional: GearItem[];
  destinationNotes?: LocalizedString;
  faqs: FAQ[];
  heroImage?: string;
  metaTitle: LocalizedString;
  metaDescription: LocalizedString;
};
