import Image from "next/image";
import { Country } from "@/types";
import { Locale, getDict, t, getSlug } from "@/lib/i18n";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionHeader } from "@/components/ui/section-header";
import { SpotCard } from "@/components/spots/spot-card";
import { AffiliateDisclosureNote } from "@/components/affiliate/affiliate-disclosure-note";
import { Badge } from "@/components/ui/badge";
import { fishingSpots } from "@/data/fishing-spots";
import { homeUrl, tripsListUrl, countryUrl } from "@/lib/routes";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";
import { absoluteUrl } from "@/lib/utils";

export function CountryTemplate({
  country,
  locale,
}: {
  country: Country;
  locale: Locale;
}) {
  const dict = getDict(locale);
  const countrySlug = getSlug(country.slug, locale);
  const path = countryUrl(locale, countrySlug);
  const spots = fishingSpots.filter((s) => s.countryId === country.id);

  const crumbs = [
    { name: dict.home, href: homeUrl(locale) },
    { name: dict.fishingTrips, href: tripsListUrl(locale) },
    { name: t(country.name, locale), href: path },
  ];

  return (
    <>
      <Header locale={locale} currentPath={path} />
      <section className="relative h-[40vh] min-h-[320px] overflow-hidden">
        {country.heroImage ? (
          <Image
            src={country.heroImage}
            alt={t(country.name, locale)}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-navy" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
        <div className="relative h-full container-wide flex flex-col justify-end pb-10 text-white">
          <div className="text-sm uppercase tracking-wide text-white/80 mb-2">
            {country.continent}
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-3">
            {dict.bestSpotsIn} {t(country.name, locale)}
          </h1>
          <p className="max-w-2xl text-white/85">
            {t(country.intro, locale)}
          </p>
        </div>
      </section>

      <main className="container-wide py-10">
        <Breadcrumbs items={crumbs} />

        <section className="mb-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border border-navy/10 rounded-2xl p-5">
            <div className="text-[11px] uppercase tracking-wide text-navy/50 mb-1">
              {dict.bestSeason}
            </div>
            <div className="text-sm text-navy">{t(country.bestSeason, locale)}</div>
          </div>
          <div className="bg-white border border-navy/10 rounded-2xl p-5">
            <div className="text-[11px] uppercase tracking-wide text-navy/50 mb-2">
              {dict.fishingTypesLabel}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {country.fishingTypes.map((ft) => (
                <Badge key={ft} variant="moss">
                  {dict.fishingTypeLabels[ft]}
                </Badge>
              ))}
            </div>
          </div>
          <div className="bg-white border border-navy/10 rounded-2xl p-5">
            <div className="text-[11px] uppercase tracking-wide text-navy/50 mb-2">
              {dict.mainSpecies}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {country.mainSpecies.map((s) => (
                <Badge key={s} variant="navy">
                  {s}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-12">
          <SectionHeader title={dict.bestSpotsIn + " " + t(country.name, locale)} />
          {spots.length === 0 ? (
            <p className="text-navy/60">No spots listed yet for this country.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {spots.map((s) => (
                <SpotCard key={s.id} spot={s} country={country} locale={locale} />
              ))}
            </div>
          )}
        </section>

        {country.licenseInfo ? (
          <section className="mb-12 bg-white rounded-2xl border border-navy/10 p-5">
            <h2 className="font-display font-semibold text-navy mb-2">
              {dict.license}
            </h2>
            <p className="text-navy/80">{t(country.licenseInfo, locale)}</p>
          </section>
        ) : null}

        <AffiliateDisclosureNote locale={locale} />
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema(crumbs.map((c) => ({ name: c.name, url: c.href }))),
            itemListSchema(
              spots.map((s) => ({
                name: t(s.name, locale),
                url: absoluteUrl(
                  `/${getSlug(country.slug, locale)}/${getSlug(s.slug, locale)}`
                ),
              }))
            ),
          ]),
        }}
      />

      <Footer locale={locale} />
    </>
  );
}
