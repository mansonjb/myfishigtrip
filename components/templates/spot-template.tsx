import { FishingSpot, Country } from "@/types";
import { Locale, getDict, t, getSlug } from "@/lib/i18n";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import dynamic from "next/dynamic";
import { SpotHero } from "@/components/spots/spot-hero";
import { SpotQuickFacts } from "@/components/spots/spot-quick-facts";

const SpotMiniMap = dynamic(
  () => import("@/components/map/spot-mini-map").then((m) => m.SpotMiniMap),
  { ssr: false }
);
import { Stay22Widget } from "@/components/affiliate/stay22-widget";
import { GearChecklistBlock } from "@/components/affiliate/gear-checklist-block";
import { PlacesBlock } from "@/components/spots/places-block";
import { FAQAccordion } from "@/components/ui/faq-accordion";
import { AffiliateDisclosureNote } from "@/components/affiliate/affiliate-disclosure-note";
import { SectionHeader } from "@/components/ui/section-header";
import {
  homeUrl,
  spotsListUrl,
  countryUrl,
  spotUrl,
  tripsListUrl,
} from "@/lib/routes";
import { breadcrumbSchema, faqSchema, touristDestinationSchema } from "@/lib/schema";
import { Compass, Ship, ShoppingBag, UtensilsCrossed } from "lucide-react";

export function SpotTemplate({
  spot,
  country,
  locale,
}: {
  spot: FishingSpot;
  country: Country;
  locale: Locale;
}) {
  const dict = getDict(locale);
  const countrySlug = getSlug(country.slug, locale);
  const spotSlug = getSlug(spot.slug, locale);
  const path = spotUrl(locale, countrySlug, spotSlug);

  const crumbs = [
    { name: dict.home, href: homeUrl(locale) },
    { name: dict.fishingTrips, href: tripsListUrl(locale) },
    { name: t(country.name, locale), href: countryUrl(locale, countrySlug) },
    { name: t(spot.name, locale), href: path },
  ];

  return (
    <>
      <Header locale={locale} currentPath={path} />
      <SpotHero spot={spot} country={country} locale={locale} />

      <main className="container-wide py-10">
        <Breadcrumbs items={crumbs} />

        <section className="mb-12">
          <SectionHeader title={dict.quickFacts} />
          <SpotQuickFacts spot={spot} locale={locale} />
        </section>

        <section className="mb-12">
          <SectionHeader title={dict.map} />
          <SpotMiniMap
            lat={spot.coordinates.lat}
            lng={spot.coordinates.lng}
            label={t(spot.name, locale)}
          />
        </section>

        <section className="mb-12 prose-fishing">
          <SectionHeader title={t(spot.name, locale)} />
          <p>{t(spot.longDescription, locale)}</p>
        </section>

        <section className="mb-12">
          <SectionHeader title={dict.bestTimeToFish} />
          <div className="bg-white rounded-2xl border border-navy/10 p-5">
            <p className="text-navy/80 leading-relaxed">
              {t(spot.bestTimeToFish, locale)}
            </p>
            {spot.tideInfo ? (
              <div className="mt-4 pt-4 border-t border-navy/10">
                <h3 className="font-display font-semibold text-navy mb-2">
                  {dict.tideInformation}
                </h3>
                <p className="text-navy/80 leading-relaxed">
                  {t(spot.tideInfo, locale)}
                </p>
              </div>
            ) : null}
          </div>
        </section>

        <section className="mb-12">
          <SectionHeader
            title={`${dict.whereToStay} — ${t(spot.name, locale)}`}
          />
          <Stay22Widget location={spot.stay22Location} locale={locale} />
        </section>

        <section className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-4">
          <PlacesBlock
            title={dict.boatRentals}
            places={spot.boatRentals}
            locale={locale}
            icon={<Ship className="w-4 h-4 text-river" />}
          />
          <PlacesBlock
            title={dict.tackleShops}
            places={spot.tackleShops}
            locale={locale}
            icon={<ShoppingBag className="w-4 h-4 text-river" />}
          />
          <PlacesBlock
            title={dict.restaurantsNearby}
            places={spot.nearbyRestaurants}
            locale={locale}
            icon={<UtensilsCrossed className="w-4 h-4 text-river" />}
          />
          <PlacesBlock
            title={dict.whereToStay}
            places={spot.nearbyStays.map((s) => ({
              name: s.name,
              type: "restaurant",
              distanceFromSpotKm: s.distanceFromSpotKm,
            }))}
            locale={locale}
            icon={<Compass className="w-4 h-4 text-river" />}
          />
        </section>

        <section className="mb-12">
          <SectionHeader
            title={`${dict.recommendedGear} — ${t(spot.name, locale)}`}
          />
          <GearChecklistBlock items={spot.gearChecklist} locale={locale} />
        </section>

        <section className="mb-12">
          <SectionHeader title={dict.suggestedItinerary} />
          <div className="bg-white rounded-2xl border border-navy/10 p-5">
            <p className="text-navy/80 leading-relaxed whitespace-pre-line">
              {t(spot.suggestedItinerary, locale)}
            </p>
          </div>
        </section>

        <section className="mb-12">
          <SectionHeader title={dict.faq} />
          <FAQAccordion faqs={spot.faqs} locale={locale} />
        </section>

        <AffiliateDisclosureNote locale={locale} />
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema(crumbs.map((c) => ({ name: c.name, url: c.href }))),
            touristDestinationSchema({
              name: `${dict.spotIn} ${t(spot.name, locale)}`,
              description: t(spot.shortDescription, locale),
              url: path,
              lat: spot.coordinates.lat,
              lng: spot.coordinates.lng,
              image: spot.heroImage,
            }),
            faqSchema(spot.faqs, locale),
          ]),
        }}
      />

      <Footer locale={locale} />
    </>
  );
}
