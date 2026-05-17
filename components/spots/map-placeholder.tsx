import { MapPin } from "lucide-react";
import { Stay22Location } from "@/types";

export function MapPlaceholder({ location }: { location: Stay22Location }) {
  const src = `https://staticmap.openstreetmap.de/staticmap.php?center=${location.lat},${location.lng}&zoom=10&size=1200x500&markers=${location.lat},${location.lng},red-pushpin`;
  return (
    <div className="relative w-full h-[280px] md:h-[360px] rounded-2xl overflow-hidden border border-navy/10 bg-sand">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={`Map of ${location.label}`}
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
      <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full text-xs text-navy">
        <MapPin className="w-3.5 h-3.5 text-accent" />
        {location.label}
      </div>
    </div>
  );
}
