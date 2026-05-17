import { ShoppingBag } from "lucide-react";
import { Locale, getDict } from "@/lib/i18n";
import { withAmazonTag } from "@/lib/affiliate";

export function AmazonAffiliateButton({
  url,
  locale,
  label,
}: {
  url?: string;
  locale: Locale;
  label?: string;
}) {
  const tagged = withAmazonTag(url);
  const dict = getDict(locale);

  if (!tagged) {
    return (
      <span className="inline-flex items-center gap-2 text-sm text-navy/50">
        {dict.viewOnAmazon}
      </span>
    );
  }

  return (
    <a
      href={tagged}
      target="_blank"
      rel="nofollow sponsored noopener"
      className="inline-flex items-center gap-2 bg-[#FF9900] text-navy font-medium px-3 py-2 rounded-lg text-sm hover:brightness-95 transition"
    >
      <ShoppingBag className="w-4 h-4" />
      {label ?? dict.checkPriceOnAmazon}
    </a>
  );
}
