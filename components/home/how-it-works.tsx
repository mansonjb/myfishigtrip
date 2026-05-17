import { Locale, getDict } from "@/lib/i18n";
import { MapPin, Clock, Bed, Compass, Backpack } from "lucide-react";

export function HowItWorks({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const stepsByLocale: Record<Locale, { title: string; desc: string; Icon: typeof MapPin }[]> = {
    en: [
      { title: "Find a fishing spot", desc: "Search by destination, species or fishing type.", Icon: MapPin },
      { title: "Check season and tides", desc: "Know when to be on the water.", Icon: Clock },
      { title: "Book a place nearby", desc: "Hotels, lodges, cabins and camping.", Icon: Bed },
      { title: "Find local services", desc: "Tackle shops, restaurants and charters.", Icon: Compass },
      { title: "Pack the right gear", desc: "Use our destination-specific checklist.", Icon: Backpack },
    ],
    fr: [
      { title: "Trouvez un spot", desc: "Par destination, espèce ou type de pêche.", Icon: MapPin },
      { title: "Vérifiez saison et marées", desc: "Sachez quand être sur l'eau.", Icon: Clock },
      { title: "Réservez un hébergement", desc: "Hôtels, gîtes, cabanes, campings.", Icon: Bed },
      { title: "Trouvez les services locaux", desc: "Magasins, restaurants, charters.", Icon: Compass },
      { title: "Préparez votre matériel", desc: "Checklist spécifique au spot.", Icon: Backpack },
    ],
    de: [
      { title: "Angelplatz finden", desc: "Nach Ziel, Art oder Angelart suchen.", Icon: MapPin },
      { title: "Saison & Gezeiten prüfen", desc: "Wann am Wasser sein.", Icon: Clock },
      { title: "Unterkunft buchen", desc: "Hotels, Lodges, Cabins, Camping.", Icon: Bed },
      { title: "Lokale Services", desc: "Angelshops, Restaurants, Charter.", Icon: Compass },
      { title: "Richtige Ausrüstung", desc: "Spot-spezifische Checkliste.", Icon: Backpack },
    ],
    es: [
      { title: "Encuentra un lugar", desc: "Por destino, especie o tipo de pesca.", Icon: MapPin },
      { title: "Comprueba temporada y mareas", desc: "Cuándo estar en el agua.", Icon: Clock },
      { title: "Reserva un alojamiento", desc: "Hoteles, lodges, cabañas, camping.", Icon: Bed },
      { title: "Servicios locales", desc: "Tiendas, restaurantes y charters.", Icon: Compass },
      { title: "El equipo adecuado", desc: "Checklist específica del destino.", Icon: Backpack },
    ],
  };
  const steps = stepsByLocale[locale];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
      {steps.map((s, i) => (
        <div key={i} className="bg-white border border-navy/10 rounded-2xl p-5">
          <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-3">
            <s.Icon className="w-5 h-5" />
          </div>
          <h3 className="font-display font-semibold text-navy mb-1">
            {i + 1}. {s.title}
          </h3>
          <p className="text-sm text-navy/70">{s.desc}</p>
        </div>
      ))}
    </div>
  );
}
