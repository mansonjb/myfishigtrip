import Image from "next/image";
import { FishingSpot, Country } from "@/types";
import { Locale, t, getDict } from "@/lib/i18n";
import { Badge } from "@/components/ui/badge";

export function SpotHero({
  spot,
  country,
  locale,
}: {
  spot: FishingSpot;
  country: Country;
  locale: Locale;
}) {
  const dict = getDict(locale);
  return (
    <section className="relative h-[60vh] min-h-[420px] w-full overflow-hidden">
      {spot.heroImage ? (
        <Image
          src={spot.heroImage}
          alt={t(spot.name, locale)}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      ) : (
        <div className="absolute inset-0 bg-navy" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
      <div className="relative h-full container-wide flex flex-col justify-end pb-12 text-white">
        <div className="text-sm uppercase tracking-wide text-white/80 mb-2">
          {t(country.name, locale)} · {t(spot.region, locale)}
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-3">
          {dict.spotIn} {t(spot.name, locale)}
        </h1>
        <p className="max-w-2xl text-white/85">
          {t(spot.shortDescription, locale)}
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          {spot.fishingTypes.map((ft) => (
            <Badge key={ft} variant="accent" className="bg-white/15 text-white">
              {dict.fishingTypeLabels[ft]}
            </Badge>
          ))}
          <Badge variant="accent" className="bg-white/15 text-white">
            {dict.environmentLabels[spot.environment]}
          </Badge>
          <Badge variant="accent" className="bg-white/15 text-white">
            {dict.difficulty}:{" "}
            {spot.difficulty === "beginner"
              ? dict.beginner
              : spot.difficulty === "intermediate"
              ? dict.intermediate
              : dict.advanced}
          </Badge>
        </div>
      </div>
    </section>
  );
}
