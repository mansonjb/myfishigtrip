import { Locale, getDict } from "@/lib/i18n";

export function AffiliateDisclosureNote({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  return (
    <p className="text-xs text-navy/60 italic border-l-2 border-accent/40 pl-3 my-4">
      {dict.affiliateDisclosure}
    </p>
  );
}
