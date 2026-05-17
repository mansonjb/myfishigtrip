import Link from "next/link";
import Image from "next/image";
import { Locale, getDict, t, getSlug } from "@/lib/i18n";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionHeader } from "@/components/ui/section-header";
import { species } from "@/data/species";
import { homeUrl, speciesListUrl, speciesUrl } from "@/lib/routes";

export function SpeciesListTemplate({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const path = speciesListUrl(locale);
  return (
    <>
      <Header locale={locale} currentPath={path} />
      <main className="container-wide py-10">
        <Breadcrumbs
          items={[
            { name: dict.home, href: homeUrl(locale) },
            { name: dict.fishSpecies, href: path },
          ]}
        />
        <SectionHeader title={dict.fishSpecies} subtitle={dict.heroSubtitle} />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {species.map((s) => {
            const slug = getSlug(s.slug, locale);
            return (
              <Link
                key={s.id}
                href={speciesUrl(locale, slug)}
                className="group block rounded-2xl overflow-hidden bg-white border border-navy/10 hover:shadow-lg transition-shadow"
              >
                <div className="relative aspect-[4/3] bg-sand">
                  {s.heroImage ? (
                    <Image
                      src={s.heroImage}
                      alt={t(s.name, locale)}
                      fill
                      sizes="(max-width: 768px) 50vw, 20vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : null}
                </div>
                <div className="p-3">
                  <h3 className="font-display font-semibold text-navy">
                    {t(s.name, locale)}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
