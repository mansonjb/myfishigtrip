import { Locale } from "@/lib/i18n";

const CONTENT: Record<Locale, { title: string; body: string[] }> = {
  en: {
    title: "About Your Fishing Trip",
    body: [
      "Your Fishing Trip is a specialized planner for anglers who travel. We help you find the best spots, understand local conditions, pick the right gear and book stays nearby — all in one place.",
      "We focus on practical, actionable information for trip planning, not generic travel content. Each destination is built around what actually matters: spots, tides, seasons, services, and gear.",
      "We monetize through carefully selected affiliate partners — accommodation through Stay22 and gear through Amazon Associates — so the planner stays free to use.",
    ],
  },
  fr: {
    title: "À propos de Your Fishing Trip",
    body: [
      "Your Fishing Trip est un planificateur de voyages pour pêcheurs. Nous vous aidons à trouver les meilleurs spots, à comprendre les conditions locales, à choisir le bon matériel et à réserver un hébergement à proximité.",
      "Nous nous concentrons sur l'information utile au voyage : spots, marées, saisons, services, matériel. Pas de blog généraliste.",
      "Nous monétisons via des partenaires affiliés sélectionnés — hébergement avec Stay22 et matériel avec Amazon Associates — afin de garder le planificateur gratuit.",
    ],
  },
  de: {
    title: "Über Your Fishing Trip",
    body: [
      "Your Fishing Trip ist ein spezialisierter Planer für reisende Angler. Wir helfen dir, die besten Plätze zu finden, lokale Bedingungen zu verstehen, die richtige Ausrüstung zu wählen und Unterkünfte zu buchen.",
      "Wir konzentrieren uns auf praktische, umsetzbare Reise-Infos: Plätze, Gezeiten, Saisons, Dienste, Ausrüstung.",
      "Wir monetarisieren über ausgewählte Affiliate-Partner — Unterkünfte über Stay22 und Ausrüstung über Amazon Associates.",
    ],
  },
  es: {
    title: "Sobre Your Fishing Trip",
    body: [
      "Your Fishing Trip es un planificador especializado para pescadores que viajan. Te ayudamos a encontrar los mejores lugares, comprender las condiciones locales, elegir el equipo y reservar alojamiento.",
      "Nos centramos en información práctica y útil para el viaje: lugares, mareas, temporadas, servicios y equipo.",
      "Monetizamos mediante socios afiliados seleccionados — alojamiento con Stay22 y equipo con Amazon Associates — para mantener el planificador gratis.",
    ],
  },
};

export function AboutContent({ locale }: { locale: Locale }) {
  const c = CONTENT[locale];
  return (
    <>
      {c.body.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </>
  );
}

export const aboutTitle = (locale: Locale) => CONTENT[locale].title;
