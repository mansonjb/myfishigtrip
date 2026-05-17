import { Place } from "@/types";
import { Locale, t } from "@/lib/i18n";
import { Compass } from "lucide-react";

export function PlacesBlock({
  title,
  places,
  locale,
  icon,
}: {
  title: string;
  places: Place[];
  locale: Locale;
  icon?: React.ReactNode;
}) {
  if (!places.length) return null;
  return (
    <div className="bg-white rounded-2xl border border-navy/10 p-5">
      <div className="flex items-center gap-2 mb-3">
        {icon ?? <Compass className="w-4 h-4 text-river" />}
        <h3 className="font-display font-semibold text-navy">{title}</h3>
      </div>
      <ul className="divide-y divide-navy/10">
        {places.map((p, i) => (
          <li
            key={i}
            className="py-3 flex items-start justify-between gap-3 text-sm"
          >
            <div>
              <div className="font-medium text-navy">{p.name}</div>
              {p.description ? (
                <div className="text-navy/60 mt-0.5">
                  {t(p.description, locale)}
                </div>
              ) : null}
            </div>
            {typeof p.distanceFromSpotKm === "number" ? (
              <span className="text-xs text-navy/50 whitespace-nowrap">
                {p.distanceFromSpotKm} km
              </span>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
