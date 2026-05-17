import Link from "next/link";
import Image from "next/image";
import { Country } from "@/types";
import { Locale, t, getSlug } from "@/lib/i18n";
import { countryUrl } from "@/lib/routes";

export function DestinationCard({
  country,
  locale,
}: {
  country: Country;
  locale: Locale;
}) {
  const slug = getSlug(country.slug, locale);
  return (
    <Link
      href={countryUrl(locale, slug)}
      className="group relative block rounded-2xl overflow-hidden aspect-[4/5] bg-navy"
    >
      {country.heroImage ? (
        <Image
          src={country.heroImage}
          alt={t(country.name, locale)}
          fill
          className="object-cover opacity-80 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
        <h3 className="font-display font-semibold text-lg">
          {t(country.name, locale)}
        </h3>
        <p className="text-white/80 text-xs line-clamp-2 mt-0.5">
          {t(country.intro, locale)}
        </p>
      </div>
    </Link>
  );
}
