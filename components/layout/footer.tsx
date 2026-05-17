import Link from "next/link";
import { Fish } from "lucide-react";
import { Locale, getDict } from "@/lib/i18n";
import {
  homeUrl,
  spotsListUrl,
  tripsListUrl,
  gearListUrl,
  speciesListUrl,
  aboutUrl,
  disclosureUrl,
  privacyUrl,
} from "@/lib/routes";

export function Footer({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-navy/10 bg-navy text-offwhite">
      <div className="container-wide py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <Link href={homeUrl(locale)} className="flex items-center gap-2 font-display font-bold mb-3">
            <Fish className="w-5 h-5" />
            Your Fishing Trip
          </Link>
          <p className="text-offwhite/70 text-sm">
            {dict.heroSubtitle}
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold mb-3 uppercase tracking-wide text-offwhite/60">
            {dict.explore}
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-accent" href={tripsListUrl(locale)}>{dict.fishingTrips}</Link></li>
            <li><Link className="hover:text-accent" href={spotsListUrl(locale)}>{dict.fishingSpots}</Link></li>
            <li><Link className="hover:text-accent" href={gearListUrl(locale)}>{dict.fishingGear}</Link></li>
            <li><Link className="hover:text-accent" href={speciesListUrl(locale)}>{dict.fishSpecies}</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold mb-3 uppercase tracking-wide text-offwhite/60">
            {dict.about}
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-accent" href={aboutUrl(locale)}>{dict.about}</Link></li>
            <li><Link className="hover:text-accent" href={disclosureUrl(locale)}>{dict.disclosurePage}</Link></li>
            <li><Link className="hover:text-accent" href={privacyUrl(locale)}>{dict.privacy}</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold mb-3 uppercase tracking-wide text-offwhite/60">
            {dict.newsletter}
          </h3>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder={dict.emailPlaceholder}
              className="flex-1 rounded-lg bg-white/10 px-3 py-2 text-sm placeholder:text-offwhite/50"
            />
            <button
              type="submit"
              className="bg-accent text-white px-3 py-2 rounded-lg text-sm hover:bg-accent/90"
            >
              {dict.newsletterCta}
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-wide py-4 text-xs text-offwhite/60 flex flex-col md:flex-row items-center justify-between gap-2">
          <span>© {year} Your Fishing Trip. {dict.copyright}.</span>
          <span>yourfishingtrip.com</span>
        </div>
      </div>
    </footer>
  );
}
