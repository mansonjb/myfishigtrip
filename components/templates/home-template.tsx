import { Locale, getDict } from "@/lib/i18n";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HomeHero } from "@/components/home/hero";
import { SectionHeader } from "@/components/ui/section-header";
import { FishingTypesGrid } from "@/components/home/fishing-types";
import { HowItWorks } from "@/components/home/how-it-works";
import { PopularIdeas } from "@/components/home/popular-ideas";
import { DestinationCard } from "@/components/spots/destination-card";
import { countries } from "@/data/countries";
import { homeUrl } from "@/lib/routes";

export function HomeTemplate({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  return (
    <>
      <Header locale={locale} currentPath={homeUrl(locale)} />
      <main className="flex-1">
        <HomeHero locale={locale} />

        <section className="container-wide py-16">
          <SectionHeader title={dict.featuredDestinations} />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {countries.map((c) => (
              <DestinationCard key={c.id} country={c} locale={locale} />
            ))}
          </div>
        </section>

        <section className="container-wide py-16">
          <SectionHeader title={dict.browseByType} />
          <FishingTypesGrid locale={locale} />
        </section>

        <section className="container-wide py-16">
          <SectionHeader title={dict.popularIdeas} />
          <PopularIdeas locale={locale} />
        </section>

        <section className="container-wide py-16">
          <SectionHeader title={dict.howItWorks} />
          <HowItWorks locale={locale} />
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
