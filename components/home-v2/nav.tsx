import Link from "next/link";
import { HLIcons } from "./icons";
import { Locale } from "@/lib/i18n";
import {
  homeUrl,
  mapUrl,
  spotsListUrl,
  gearListUrl,
  speciesListUrl,
  tripsListUrl,
} from "@/lib/routes";

export function V2Nav({ locale }: { locale: Locale }) {
  return (
    <nav className="hl-nav">
      <Link href={homeUrl(locale)} className="hl-brand">
        <span className="hl-brand-mark">
          <HLIcons.hook />
        </span>
        YOUR FISHING TRIP<span style={{ color: "var(--hl-accent)" }}>.</span>
      </Link>
      <ul className="hl-nav-links">
        <li>
          <Link href={mapUrl(locale)}>
            Map <HLIcons.chevron />
          </Link>
        </li>
        <li>
          <Link href={spotsListUrl(locale)}>Spots</Link>
        </li>
        <li>
          <Link href={tripsListUrl(locale)}>Trips</Link>
        </li>
        <li>
          <Link href={gearListUrl(locale)}>Gear</Link>
        </li>
        <li>
          <Link href={speciesListUrl(locale)}>Species</Link>
        </li>
      </ul>
      <div className="hl-spacer" />
      <button className="hl-icon-btn" aria-label="Search" type="button">
        <HLIcons.search />
      </button>
      <Link href={gearListUrl(locale)} className="hl-cta">
        Shop now <HLIcons.arrowUR />
      </Link>
    </nav>
  );
}
