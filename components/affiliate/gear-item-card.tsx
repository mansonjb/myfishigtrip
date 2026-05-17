import { GearItem } from "@/types";
import { Locale, t, getDict } from "@/lib/i18n";
import { Badge } from "@/components/ui/badge";
import { AmazonAffiliateButton } from "./amazon-affiliate-button";

export function GearItemCard({
  item,
  locale,
}: {
  item: GearItem;
  locale: Locale;
}) {
  const dict = getDict(locale);
  const priorityLabel =
    item.priority === "essential"
      ? dict.essential
      : item.priority === "recommended"
      ? dict.recommended
      : dict.optional;

  const variantMap = {
    essential: "essential",
    recommended: "recommended",
    optional: "optional",
  } as const;

  return (
    <div className="bg-white rounded-2xl p-5 border border-navy/10 flex flex-col h-full">
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-display font-semibold text-navy">
          {t(item.name, locale)}
        </h3>
        <Badge variant={variantMap[item.priority]}>{priorityLabel}</Badge>
      </div>
      <p className="text-sm text-navy/70 mb-4 flex-1">
        {t(item.reason, locale)}
      </p>
      <div className="mt-auto">
        <AmazonAffiliateButton url={item.amazonAffiliateUrl} locale={locale} />
      </div>
    </div>
  );
}
