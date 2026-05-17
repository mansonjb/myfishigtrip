import { Locale, getDict, t, getSlug } from "@/lib/i18n";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionHeader } from "@/components/ui/section-header";
import { SpotCard } from "@/components/spots/spot-card";
import { fishingSpots } from "@/data/fishing-spots";
import { getCountryById } from "@/data/countries";
import { homeUrl, spotsListUrl } from "@/lib/routes";

export function SpotsListTemplate({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const path = spotsListUrl(locale);
  return (
    <>
      <Header locale={locale} currentPath={path} />
      <main className="container-wide py-10">
        <Breadcrumbs
          items={[
            { name: dict.home, href: homeUrl(locale) },
            { name: dict.fishingSpots, href: path },
          ]}
        />
        <SectionHeader
          title={dict.fishingSpots}
          subtitle={dict.heroSubtitle}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {fishingSpots.map((s) => {
            const c = getCountryById(s.countryId);
            if (!c) return null;
            return <SpotCard key={s.id} spot={s} country={c} locale={locale} />;
          })}
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
