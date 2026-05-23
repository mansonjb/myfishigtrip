import Link from "next/link";
import { HLIcons } from "./icons";
import { Locale } from "@/lib/i18n";
import { gearListUrl, mapUrl } from "@/lib/routes";

// High-resolution Unsplash photo: fishing rods on a boat at sunset.
// Replaces the SVG dawn scene from the prototype with a real fishing
// photograph — orange-gold sky pairs naturally with the accent color.
const HERO_IMG =
  "https://images.unsplash.com/photo-1526625361769-ab16cb89b155?w=1900&q=85&auto=format&fit=crop";

export function V2Hero({ locale }: { locale: Locale }) {
  return (
    <section className="hl-hero">
      <div
        className="hl-hero-img"
        style={{ backgroundImage: `url("${HERO_IMG}")` }}
        aria-hidden="true"
      />
      <div className="hl-hero-overlay" />
      <div className="hl-hero-grain" />
      <div className="hl-hero-meta">
        <span className="hl-chip live">Season open</span>
        <span className="hl-chip">US · 2026</span>
      </div>
      <div className="hl-hero-content">
        <h1 className="hl-display">
          Fishing
          <br />
          starts with <em>the<br />right</em> gear
        </h1>
        <div className="hl-hero-bottom">
          <Link href={gearListUrl(locale)} className="hl-pill-btn">
            Explore the shop <HLIcons.arrowUR />
          </Link>
          <p>
            Mapped spots, sharp technique notes and field-tested gear — Amazon
            picks by fishing style and water type.
          </p>
        </div>
      </div>
      <span className="hl-script hl-hero-script">First light</span>
    </section>
  );
}

export { HERO_IMG as V2_HERO_IMG };
