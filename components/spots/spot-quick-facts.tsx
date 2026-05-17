import { FishingSpot } from "@/types";
import { Locale, getDict, t } from "@/lib/i18n";

function Item({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl border border-navy/10 p-4">
      <div className="text-[11px] uppercase tracking-wide text-navy/50 mb-1">
        {label}
      </div>
      <div className="text-sm font-medium text-navy">{value}</div>
    </div>
  );
}

export function SpotQuickFacts({
  spot,
  locale,
}: {
  spot: FishingSpot;
  locale: Locale;
}) {
  const dict = getDict(locale);
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      <Item label={dict.bestSeason} value={spot.bestMonths.join(", ")} />
      <Item
        label={dict.environment}
        value={dict.environmentLabels[spot.environment]}
      />
      <Item label={dict.license} value={spot.licenseRequired ? dict.yes : dict.no} />
      <Item label={dict.tideDependent} value={spot.tideDependent ? dict.yes : dict.no} />
      {spot.nearestCity ? (
        <Item label={dict.nearestCity} value={t(spot.nearestCity, locale)} />
      ) : null}
      {spot.nearestAirport ? (
        <Item label={dict.nearestAirport} value={t(spot.nearestAirport, locale)} />
      ) : null}
      <Item
        label={dict.difficulty}
        value={
          spot.difficulty === "beginner"
            ? dict.beginner
            : spot.difficulty === "intermediate"
            ? dict.intermediate
            : dict.advanced
        }
      />
      {spot.familyFriendly !== undefined ? (
        <Item label={dict.familyFriendly} value={spot.familyFriendly ? dict.yes : dict.no} />
      ) : null}
    </div>
  );
}
