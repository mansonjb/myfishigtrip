import { Locale } from "@/lib/i18n";
import { V2Nav } from "@/components/home-v2/nav";
import { V2Hero } from "@/components/home-v2/hero";
import { V2CardsRow } from "@/components/home-v2/cards-row";
import { V2SpotsSection } from "@/components/home-v2/spots-section";
import { V2ProductsSection } from "@/components/home-v2/products-section";
import { V2JournalSection } from "@/components/home-v2/journal-section";
import { V2StripSection } from "@/components/home-v2/strip-section";
import { V2Footer } from "@/components/home-v2/footer";

export function HomeV2Template({ locale }: { locale: Locale }) {
  return (
    <div className="hl-body" style={{ background: "var(--hl-frame)" }}>
      <div className="hl-page">
        <div className="hl-frame">
          <V2Nav locale={locale} />
          <V2Hero locale={locale} />
          <V2CardsRow locale={locale} />
          <V2SpotsSection />
          <V2ProductsSection />
          <V2JournalSection />
          <V2StripSection />
        </div>
      </div>
      <V2Footer locale={locale} />
    </div>
  );
}
