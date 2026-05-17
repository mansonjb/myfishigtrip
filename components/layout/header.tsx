import Link from "next/link";
import { Fish } from "lucide-react";
import { Locale, getDict } from "@/lib/i18n";
import {
  homeUrl,
  spotsListUrl,
  tripsListUrl,
  gearListUrl,
  speciesListUrl,
  mapUrl,
} from "@/lib/routes";
import { LanguageSwitcher } from "./language-switcher";

export function Header({ locale, currentPath }: { locale: Locale; currentPath: string }) {
  const dict = getDict(locale);
  const links = [
    { href: mapUrl(locale), label: dict.map },
    { href: tripsListUrl(locale), label: dict.fishingTrips },
    { href: spotsListUrl(locale), label: dict.fishingSpots },
    { href: gearListUrl(locale), label: dict.fishingGear },
    { href: speciesListUrl(locale), label: dict.fishSpecies },
  ];

  return (
    <header className="sticky top-0 z-30 bg-offwhite/90 backdrop-blur border-b border-navy/10">
      <div className="container-wide flex items-center justify-between h-16">
        <Link href={homeUrl(locale)} className="flex items-center gap-2 font-display font-bold text-navy">
          <Fish className="w-6 h-6 text-river" />
          <span>Your Fishing Trip</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-navy/80 hover:text-accent transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <LanguageSwitcher locale={locale} currentPath={currentPath} />
      </div>
    </header>
  );
}
