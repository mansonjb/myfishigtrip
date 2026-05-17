import Link from "next/link";
import { Locale, getDict, t, getSlug } from "@/lib/i18n";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SectionHeader } from "@/components/ui/section-header";
import { gearPages } from "@/data/gear";
import { homeUrl, gearListUrl, gearUrl } from "@/lib/routes";
import { Backpack } from "lucide-react";

export function GearListTemplate({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const path = gearListUrl(locale);
  return (
    <>
      <Header locale={locale} currentPath={path} />
      <main className="container-wide py-10">
        <Breadcrumbs
          items={[
            { name: dict.home, href: homeUrl(locale) },
            { name: dict.fishingGear, href: path },
          ]}
        />
        <SectionHeader
          title={dict.fishingGear}
          subtitle={dict.heroSubtitle}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {gearPages.map((g) => {
            const slug = getSlug(g.slug, locale);
            return (
              <Link
                key={g.id}
                href={gearUrl(locale, slug)}
                className="block bg-white border border-navy/10 rounded-2xl p-5 hover:border-accent transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-3">
                  <Backpack className="w-5 h-5" />
                </div>
                <h3 className="font-display font-semibold text-navy mb-1">
                  {t(g.title, locale)}
                </h3>
                <p className="text-sm text-navy/70 line-clamp-3">
                  {t(g.intro, locale)}
                </p>
              </Link>
            );
          })}
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
