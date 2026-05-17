import { Stay22Location } from "@/types";
import { Locale, getDict } from "@/lib/i18n";
import { stay22EmbedUrl, getStay22ScriptUrl } from "@/lib/affiliate";
import { AffiliateDisclosureNote } from "./affiliate-disclosure-note";
import { MapPin } from "lucide-react";

export function Stay22Widget({
  location,
  locale,
}: {
  location: Stay22Location;
  locale: Locale;
}) {
  const dict = getDict(locale);
  const embed = stay22EmbedUrl(location);
  const scriptUrl = getStay22ScriptUrl();
  const hasScript = Boolean(scriptUrl);

  return (
    <div>
      <div className="bg-white rounded-2xl border border-navy/10 p-2 overflow-hidden">
        {hasScript ? (
          <iframe
            src={embed}
            className="w-full h-[420px] rounded-xl border-0"
            title={`Stays near ${location.label}`}
            loading="lazy"
          />
        ) : (
          <div className="bg-sand/60 rounded-xl h-[280px] md:h-[360px] flex flex-col items-center justify-center text-center p-6">
            <MapPin className="w-10 h-10 text-river mb-3" />
            <div className="font-display font-semibold text-navy text-lg mb-1">
              {dict.whereToStay}
            </div>
            <p className="text-navy/70 text-sm max-w-sm">
              {dict.findStays}
            </p>
            <a
              href={`https://www.stay22.com/allez/royale?aid=demo&campaign=yourfishingtrip&map_lat=${location.lat}&map_lng=${location.lng}`}
              target="_blank"
              rel="nofollow sponsored noopener"
              className="mt-4 inline-flex items-center gap-2 bg-accent text-white px-4 py-2 rounded-lg text-sm hover:bg-accent/90"
            >
              {dict.findStays}
            </a>
          </div>
        )}
      </div>
      <AffiliateDisclosureNote locale={locale} />
    </div>
  );
}
