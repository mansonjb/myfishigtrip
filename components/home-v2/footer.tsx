import Link from "next/link";
import { HLIcons } from "./icons";
import { Locale } from "@/lib/i18n";
import {
  homeUrl,
  mapUrl,
  spotsListUrl,
  tripsListUrl,
  gearListUrl,
  speciesListUrl,
  aboutUrl,
  disclosureUrl,
  privacyUrl,
} from "@/lib/routes";

export function V2Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="hl-footer">
      <div className="hl-foot-grid">
        <div className="hl-foot-brand">
          <Link
            href={homeUrl(locale)}
            className="hl-brand"
            style={{ color: "var(--hl-paper)" }}
          >
            <span className="hl-brand-mark">
              <HLIcons.hook />
            </span>
            YOUR FISHING TRIP<span style={{ color: "var(--hl-accent)" }}>.</span>
          </Link>
          <p>
            The independent fishing guide. Spots, gear, technique — for every
            level.
          </p>
        </div>
        <div>
          <h5>Discover</h5>
          <ul>
            <li><Link href={mapUrl(locale)}>Map</Link></li>
            <li><Link href={spotsListUrl(locale)}>Spots</Link></li>
            <li><Link href={tripsListUrl(locale)}>Trips</Link></li>
            <li><Link href={speciesListUrl(locale)}>Species</Link></li>
          </ul>
        </div>
        <div>
          <h5>Fishing styles</h5>
          <ul>
            <li><Link href={gearListUrl(locale)}>Bass &amp; predators</Link></li>
            <li><Link href={gearListUrl(locale)}>Saltwater</Link></li>
            <li><Link href={gearListUrl(locale)}>Fly fishing</Link></li>
            <li><Link href={gearListUrl(locale)}>Carp &amp; coarse</Link></li>
          </ul>
        </div>
        <div>
          <h5>About</h5>
          <ul>
            <li><Link href={aboutUrl(locale)}>The team</Link></li>
            <li><Link href={disclosureUrl(locale)}>Amazon affiliate</Link></li>
            <li><Link href={aboutUrl(locale)}>Contact</Link></li>
            <li><Link href={privacyUrl(locale)}>Legal</Link></li>
          </ul>
        </div>
      </div>
      <div className="hl-foot-bottom">
        <span>© {new Date().getFullYear()} Your Fishing Trip. All rights reserved.</span>
        <span>Made for anglers · Fish responsibly</span>
      </div>
    </footer>
  );
}
