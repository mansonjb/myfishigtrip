import { GearItem } from "@/types";
import { Locale } from "@/lib/i18n";
import { GearItemCard } from "./gear-item-card";
import { AffiliateDisclosureNote } from "./affiliate-disclosure-note";

export function GearChecklistBlock({
  items,
  locale,
}: {
  items: GearItem[];
  locale: Locale;
}) {
  if (!items.length) return null;
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item, i) => (
          <GearItemCard key={i} item={item} locale={locale} />
        ))}
      </div>
      <AffiliateDisclosureNote locale={locale} />
    </div>
  );
}
