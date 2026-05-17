import { Locale, getDict } from "@/lib/i18n";
import { Fish, Anchor, Waves, Bug, Sparkles, Mountain, Sailboat } from "lucide-react";
import { FishingType } from "@/types";
import { spotsListUrl } from "@/lib/routes";
import Link from "next/link";

const ICONS: Partial<Record<FishingType, React.ComponentType<{ className?: string }>>> = {
  fly: Bug,
  carp: Fish,
  sea: Waves,
  surfcasting: Waves,
  predator: Sparkles,
  bass: Fish,
  pike: Fish,
  trout: Mountain,
  "big-game": Anchor,
  boat: Sailboat,
  shore: Waves,
};

const TYPES: FishingType[] = [
  "fly",
  "carp",
  "sea",
  "surfcasting",
  "predator",
  "bass",
  "pike",
  "trout",
  "big-game",
];

export function FishingTypesGrid({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3">
      {TYPES.map((t) => {
        const Icon = ICONS[t] ?? Fish;
        return (
          <Link
            key={t}
            href={`${spotsListUrl(locale)}?type=${t}`}
            className="bg-white border border-navy/10 rounded-2xl p-5 flex items-center gap-3 hover:border-accent transition-colors group"
          >
            <div className="w-10 h-10 rounded-xl bg-river/10 flex items-center justify-center text-river group-hover:bg-accent/10 group-hover:text-accent transition-colors">
              <Icon className="w-5 h-5" />
            </div>
            <span className="font-medium text-navy">
              {dict.fishingTypeLabels[t]}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
