import Link from "next/link";
import Image from "next/image";
import { FishingSpot, Country } from "@/types";
import { Locale, t, getDict, getSlug } from "@/lib/i18n";
import { spotUrl } from "@/lib/routes";
import { Badge } from "@/components/ui/badge";

export function SpotCard({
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
  return (
    <Link
      href={spotUrl(locale, countrySlug, spotSlug)}
      className="group block rounded-2xl overflow-hidden bg-white border border-navy/10 hover:shadow-lg transition-shadow"
    >
      <div className="relative w-full aspect-[16/10] bg-sand">
        {spot.heroImage ? (
          <Image
            src={spot.heroImage}
            alt={t(spot.name, locale)}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : null}
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-display font-semibold text-lg text-navy">
            {t(spot.name, locale)}
          </h3>
          <span className="text-xs text-navy/50">{t(country.name, locale)}</span>
        </div>
        <p className="text-sm text-navy/70 line-clamp-2 mb-3">
          {t(spot.shortDescription, locale)}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {spot.fishingTypes.slice(0, 3).map((ft) => (
            <Badge key={ft} variant="moss">
              {dict.fishingTypeLabels[ft]}
            </Badge>
          ))}
          <Badge variant="navy">
            {dict.environmentLabels[spot.environment]}
          </Badge>
        </div>
      </div>
    </Link>
  );
}
