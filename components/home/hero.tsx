import { Search } from "lucide-react";
import { Locale, getDict } from "@/lib/i18n";
import { CTAButton } from "@/components/ui/cta-button";
import { tripsListUrl, gearListUrl, mapUrl } from "@/lib/routes";

export function HomeHero({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div
        className="absolute inset-0 opacity-30 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1498855926480-d98e83099315?w=1900&q=80')",
        }}
      />
      <div className="relative container-wide py-24 md:py-32">
        <h1 className="text-4xl md:text-6xl font-display font-bold max-w-3xl">
          {dict.heroTitle}
        </h1>
        <p className="mt-4 text-lg text-white/85 max-w-2xl">
          {dict.heroSubtitle}
        </p>
        <div className="mt-8 max-w-2xl bg-white rounded-2xl p-2 flex items-center shadow-xl">
          <Search className="w-5 h-5 mx-3 text-navy/40" />
          <input
            type="text"
            placeholder={dict.search}
            className="flex-1 outline-none text-navy py-2 placeholder:text-navy/40"
            aria-label={dict.search}
          />
          <button className="bg-accent text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-accent/90">
            {dict.findSpots}
          </button>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <CTAButton href={mapUrl(locale)} variant="primary">
            {dict.map}
          </CTAButton>
          <CTAButton href={tripsListUrl(locale)} variant="secondary">
            {dict.explore}
          </CTAButton>
          <CTAButton href={gearListUrl(locale)} variant="ghost" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
            {dict.findGear}
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
