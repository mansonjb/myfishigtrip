import Link from "next/link";
import { HLIcons } from "./icons";
import { Locale } from "@/lib/i18n";
import { mapUrl, gearListUrl } from "@/lib/routes";

export function V2CardsRow({ locale }: { locale: Locale }) {
  return (
    <div className="hl-cards-row">
      <div className="hl-card sage">
        <div>
          <div className="hl-card-eyebrow">Verified spots</div>
          <h2>
            Over 5,000
            <br />
            <span className="hl-card-script">mapped</span> spots
            <br />
            across the world
          </h2>
        </div>
        <Link className="hl-card-shop" href={mapUrl(locale)}>
          See the map <HLIcons.arrowR />
        </Link>
        <div
          className="hl-card-img"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' fill='none' stroke='%231d3f4a' stroke-width='0.6' opacity='0.55'><path d='M0 100 Q50 70 100 100 T200 100'/><path d='M0 120 Q50 90 100 120 T200 120'/><path d='M0 80 Q50 50 100 80 T200 80'/><path d='M0 140 Q50 110 100 140 T200 140'/><path d='M0 60 Q50 30 100 60 T200 60'/><circle cx='80' cy='95' r='3' fill='%23E8623C' stroke='none'/><circle cx='130' cy='110' r='3' fill='%23E8623C' stroke='none'/><circle cx='60' cy='130' r='3' fill='%23E8623C' stroke='none'/><circle cx='150' cy='75' r='3' fill='%23E8623C' stroke='none'/></svg>\")",
          }}
        />
      </div>
      <div className="hl-card sand">
        <div>
          <div className="hl-card-eyebrow">Amazon picks</div>
          <h2>
            Gear <span className="hl-card-script">tested</span> &amp; recommended
          </h2>
        </div>
        <Link className="hl-card-shop" href={gearListUrl(locale)}>
          Shop now <HLIcons.arrowR />
        </Link>
        <div
          className="hl-card-img"
          style={{
            right: "-30px",
            bottom: "-20px",
            width: "55%",
            height: "85%",
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' fill='none'><circle cx='100' cy='100' r='60' stroke='%236e5a22' stroke-width='1.5' opacity='0.4'/><circle cx='100' cy='100' r='44' stroke='%236e5a22' stroke-width='1.5' opacity='0.4'/><circle cx='100' cy='100' r='28' stroke='%236e5a22' stroke-width='1.5' opacity='0.4'/><path d='M100 40 L100 30 M100 170 L100 160 M40 100 L30 100 M170 100 L160 100' stroke='%236e5a22' stroke-width='2' opacity='0.5'/></svg>\")",
          }}
        />
      </div>
    </div>
  );
}
