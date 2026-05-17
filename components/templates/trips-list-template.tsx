import { Locale, getDict } from "@/lib/i18n";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionHeader } from "@/components/ui/section-header";
import { DestinationCard } from "@/components/spots/destination-card";
import { countries } from "@/data/countries";
import { homeUrl, tripsListUrl } from "@/lib/routes";

export function TripsListTemplate({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const path = tripsListUrl(locale);
  return (
    <>
      <Header locale={locale} currentPath={path} />
      <main className="container-wide py-10">
        <Breadcrumbs
          items={[
            { name: dict.home, href: homeUrl(locale) },
            { name: dict.fishingTrips, href: path },
          ]}
        />
        <SectionHeader
          title={dict.fishingTrips}
          subtitle={dict.heroSubtitle}
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {countries.map((c) => (
            <DestinationCard key={c.id} country={c} locale={locale} />
          ))}
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
