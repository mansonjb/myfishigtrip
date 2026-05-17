import Image from "next/image";
import Link from "next/link";
import { FishSpecies } from "@/types";
import { Locale, getDict, t, getSlug } from "@/lib/i18n";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionHeader } from "@/components/ui/section-header";
import { GearChecklistBlock } from "@/components/affiliate/gear-checklist-block";
import { AffiliateDisclosureNote } from "@/components/affiliate/affiliate-disclosure-note";
import { getCountryById } from "@/data/countries";
import {
  homeUrl,
  speciesListUrl,
  speciesUrl,
  countryUrl,
} from "@/lib/routes";
import { breadcrumbSchema } from "@/lib/schema";

export function SpeciesTemplate({
  fish,
  locale,
}: {
  fish: FishSpecies;
  locale: Locale;
}) {
  const dict = getDict(locale);
  const slug = getSlug(fish.slug, locale);
  const path = speciesUrl(locale, slug);

  const crumbs = [
    { name: dict.home, href: homeUrl(locale) },
    { name: dict.fishSpecies, href: speciesListUrl(locale) },
    { name: t(fish.name, locale), href: path },
  ];

  return (
    <>
      <Header locale={locale} currentPath={path} />
      <section className="relative h-[40vh] min-h-[280px] overflow-hidden">
        {fish.heroImage ? (
          <Image
            src={fish.heroImage}
            alt={t(fish.name, locale)}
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
          <h1 className="text-4xl md:text-5xl font-display font-bold">
            {t(fish.name, locale)}
          </h1>
          <p className="max-w-2xl text-white/85 mt-2">
            {t(fish.description, locale)}
          </p>
        </div>
      </section>
      <main className="container-wide py-10">
        <Breadcrumbs items={crumbs} />

        <section className="mb-10 bg-white rounded-2xl border border-navy/10 p-5">
          <div className="text-[11px] uppercase tracking-wide text-navy/50 mb-1">
            {dict.bestSeason}
          </div>
          <p className="text-navy/85">{t(fish.bestSeason, locale)}</p>
        </section>

        {fish.bestDestinations.length ? (
          <section className="mb-10">
            <SectionHeader title={dict.featuredDestinations} />
            <div className="flex flex-wrap gap-2">
              {fish.bestDestinations
                .map((id) => getCountryById(id))
                .filter(Boolean)
                .map((c) => (
                  <Link
                    key={c!.id}
                    href={countryUrl(locale, getSlug(c!.slug, locale))}
                    className="px-4 py-2 rounded-xl bg-white border border-navy/10 text-navy hover:border-accent transition-colors"
                  >
                    {t(c!.name, locale)}
                  </Link>
                ))}
            </div>
          </section>
        ) : null}

        {fish.recommendedGear.length ? (
          <section className="mb-10">
            <SectionHeader title={dict.recommendedGear} />
            <GearChecklistBlock items={fish.recommendedGear} locale={locale} />
          </section>
        ) : null}

        <AffiliateDisclosureNote locale={locale} />
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema(crumbs.map((c) => ({ name: c.name, url: c.href })))
          ),
        }}
      />

      <Footer locale={locale} />
    </>
  );
}
