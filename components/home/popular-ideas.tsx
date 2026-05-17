import Link from "next/link";
import { Locale } from "@/lib/i18n";
import {
  countryUrl,
  spotsListUrl,
  speciesUrl,
  tripsListUrl,
} from "@/lib/routes";

export function PopularIdeas({ locale }: { locale: Locale }) {
  const ideas: Record<Locale, { label: string; href: string }[]> = {
    en: [
      { label: "Best fishing trips in Europe", href: tripsListUrl(locale) },
      { label: "Best places for fly fishing in Europe", href: `${spotsListUrl(locale)}?type=fly` },
      { label: "Best carp fishing lakes in France", href: countryUrl(locale, "france") },
      { label: "Best surf fishing spots in Morocco", href: countryUrl(locale, "morocco") },
      { label: "Best tarpon fishing spots", href: speciesUrl(locale, "tarpon") },
    ],
    fr: [
      { label: "Meilleurs voyages de pêche en Europe", href: tripsListUrl(locale) },
      { label: "Pêche à la mouche en Europe", href: `${spotsListUrl(locale)}?type=fly` },
      { label: "Meilleurs lacs à carpe en France", href: countryUrl(locale, "france") },
      { label: "Surfcasting au Maroc", href: countryUrl(locale, "maroc") },
      { label: "Meilleurs spots à tarpon", href: speciesUrl(locale, "tarpon") },
    ],
    de: [
      { label: "Beste Angelreisen in Europa", href: tripsListUrl(locale) },
      { label: "Fliegenfischen in Europa", href: `${spotsListUrl(locale)}?type=fly` },
      { label: "Beste Karpfenseen in Frankreich", href: countryUrl(locale, "frankreich") },
      { label: "Brandungsangeln in Marokko", href: countryUrl(locale, "marokko") },
      { label: "Beste Tarpun-Plätze", href: speciesUrl(locale, "tarpun") },
    ],
    es: [
      { label: "Mejores viajes de pesca en Europa", href: tripsListUrl(locale) },
      { label: "Pesca con mosca en Europa", href: `${spotsListUrl(locale)}?type=fly` },
      { label: "Mejores lagos de carpa en Francia", href: countryUrl(locale, "francia") },
      { label: "Surfcasting en Marruecos", href: countryUrl(locale, "marruecos") },
      { label: "Mejores lugares de tarpón", href: speciesUrl(locale, "tarpon") },
    ],
  };
  const list = ideas[locale];
  return (
    <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
      {list.map((i, idx) => (
        <li key={idx}>
          <Link
            href={i.href}
            className="block bg-white border border-navy/10 rounded-2xl p-5 hover:border-accent transition-colors text-navy font-medium"
          >
            {i.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
