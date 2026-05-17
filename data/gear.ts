import { GearPage } from "@/types";
import { commonGear } from "./gear-items";

export const gearPages: GearPage[] = [
  {
    id: "fishing-trip-checklist",
    slug: {
      en: "fishing-trip-checklist",
      fr: "checklist-voyage-peche",
      de: "angelreise-checkliste",
      es: "checklist-viaje-pesca",
    },
    title: {
      en: "Fishing trip checklist",
      fr: "Checklist voyage de pêche",
      de: "Angelreise-Checkliste",
      es: "Checklist de viaje de pesca",
    },
    intro: {
      en: "What to pack for any fishing trip — from a weekend on the coast to a week of saltwater chasing. Built to work for shore, boat and fly.",
      fr: "Tout ce qu'il faut emporter pour un voyage de pêche — du week-end à la semaine au sel. Valable pour le bord, le bateau et la mouche.",
      de: "Was du für jede Angelreise einpacken solltest — vom Wochenende bis zur Woche.",
      es: "Qué llevar para cualquier viaje de pesca — desde el fin de semana hasta una semana en sal.",
    },
    essential: [
      commonGear.travelRod,
      commonGear.spinningReel,
      commonGear.braidedLine,
      commonGear.pliers,
      commonGear.tackleBox,
    ],
    recommended: [
      commonGear.fluoroLeader,
      commonGear.polarized,
      commonGear.headlamp,
      commonGear.hatBuff,
      commonGear.rodCase,
    ],
    optional: [commonGear.waders],
    faqs: [
      {
        question: {
          en: "Can I take a fishing rod on a plane?",
          fr: "Peut-on prendre une canne à pêche en avion ?",
          de: "Darf ich eine Angelrute im Flugzeug mitnehmen?",
          es: "¿Puedo llevar una caña de pescar en el avión?",
        },
        answer: {
          en: "Yes, in checked baggage. A hard travel tube is strongly recommended. Multi-piece travel rods can sometimes go as carry-on.",
          fr: "Oui, en bagage soute. Un tube rigide est fortement recommandé. Les cannes voyage peuvent parfois passer en cabine.",
          de: "Ja, im aufgegebenen Gepäck. Ein harter Tubus wird dringend empfohlen.",
          es: "Sí, en equipaje facturado. Un tubo rígido es muy recomendable.",
        },
      },
    ],
    metaTitle: {
      en: "Fishing Trip Gear Checklist: What to Pack for Your Next Trip",
      fr: "Checklist matériel voyage de pêche : que mettre dans son sac",
      de: "Angelreise-Checkliste: Was du einpacken solltest",
      es: "Checklist de equipo para viaje de pesca: qué llevar",
    },
    metaDescription: {
      en: "A complete checklist of essential, recommended and optional gear to pack for any fishing trip — shore, boat or fly.",
      fr: "La checklist complète : essentiel, recommandé et optionnel pour tout voyage de pêche.",
      de: "Komplette Checkliste für jede Angelreise.",
      es: "Checklist completo: esencial, recomendado y opcional para viajes de pesca.",
    },
  },
  {
    id: "surf-fishing",
    slug: {
      en: "surf-fishing",
      fr: "peche-surfcasting",
      de: "brandungsangeln",
      es: "pesca-surf",
    },
    title: {
      en: "Surf fishing gear",
      fr: "Matériel de surfcasting",
      de: "Brandungsangel-Ausrüstung",
      es: "Equipo de surf fishing",
    },
    intro: {
      en: "Surfcasting setups for big sandy beaches and rocky points. Long rods, salt-tough reels, the right rigs.",
      fr: "Surfcasting pour grandes plages et pointes rocheuses. Longues cannes, moulinets renforcés sel, montages adaptés.",
      de: "Brandungsangeln für Sandstrände und Felsspitzen.",
      es: "Surfcasting para playas grandes y puntas rocosas.",
    },
    essential: [commonGear.surfRod, commonGear.spinningReel, commonGear.braidedLine],
    recommended: [commonGear.fluoroLeader, commonGear.headlamp, commonGear.polarized],
    optional: [commonGear.waders, commonGear.hatBuff],
    faqs: [
      {
        question: {
          en: "What rod length is best for surf fishing?",
          fr: "Quelle longueur de canne pour le surfcasting ?",
          de: "Welche Rutenlänge eignet sich am besten?",
          es: "¿Qué longitud de caña es mejor para surfcasting?",
        },
        answer: {
          en: "12 to 14 feet (3.90–4.20 m) covers most surf situations.",
          fr: "12 à 14 pieds (3,90–4,20 m) couvrent la plupart des situations.",
          de: "12 bis 14 Fuß sind Standard.",
          es: "De 12 a 14 pies (3,90–4,20 m) cubre la mayoría de situaciones.",
        },
      },
    ],
    metaTitle: {
      en: "Surf Fishing Gear: Rods, Reels and Rigs for Surfcasting",
      fr: "Matériel de surfcasting : cannes, moulinets et montages",
      de: "Brandungsangel-Ausrüstung: Ruten, Rollen, Montagen",
      es: "Equipo de surf fishing: cañas, carretes y montajes",
    },
    metaDescription: {
      en: "What to bring surfcasting: rods, reels, lines, leaders and rigs for sandy beaches and rocky points.",
      fr: "Que prendre en surfcasting : cannes, moulinets, lignes, bas de ligne, montages.",
      de: "Was zum Brandungsangeln gehört.",
      es: "Qué llevar al surfcasting: cañas, carretes, líneas, bajos de línea.",
    },
  },
  {
    id: "fly-fishing",
    slug: {
      en: "fly-fishing",
      fr: "peche-a-la-mouche",
      de: "fliegenfischen",
      es: "pesca-con-mosca",
    },
    title: {
      en: "Fly fishing gear",
      fr: "Matériel pour la pêche à la mouche",
      de: "Fliegenfischer-Ausrüstung",
      es: "Equipo para pesca con mosca",
    },
    intro: {
      en: "A versatile fly setup that works on trout streams, lakes and light saltwater.",
      fr: "Un set polyvalent pour rivière à truite, lac et mer légère.",
      de: "Vielseitiges Fliegen-Setup für Bach, See und leichtes Salzwasser.",
      es: "Un equipo versátil para río, lago y agua salada ligera.",
    },
    essential: [commonGear.flyRod, commonGear.fluoroLeader, commonGear.waders],
    recommended: [commonGear.polarized, commonGear.hatBuff, commonGear.headlamp],
    optional: [commonGear.tackleBox],
    faqs: [
      {
        question: {
          en: "What's the best fly rod weight to start with?",
          fr: "Quel soie pour débuter à la mouche ?",
          de: "Welche Klasse fürs Fliegen-Einsteiger?",
          es: "¿Qué peso de caña de mosca para empezar?",
        },
        answer: {
          en: "A 9 ft #6 is the most universal — good for trout, light bass and small saltwater.",
          fr: "Une 9 pieds #6 est la plus polyvalente.",
          de: "Eine 9 ft Klasse 6 ist am vielseitigsten.",
          es: "Una 9 pies #6 es la más versátil.",
        },
      },
    ],
    metaTitle: {
      en: "Fly Fishing Gear: Rod, Reel and Line for Trout and More",
      fr: "Matériel pêche à la mouche : canne, moulinet, soie",
      de: "Fliegenfischer-Ausrüstung: Rute, Rolle, Schnur",
      es: "Equipo de pesca con mosca: caña, carrete, línea",
    },
    metaDescription: {
      en: "Pick the right fly rod, reel and lines for trout streams, lakes and light saltwater.",
      fr: "Choisir la bonne canne mouche, moulinet et soies.",
      de: "Die richtige Fliegenrute, Rolle und Schnur wählen.",
      es: "Elige la caña, carrete y línea de mosca adecuados.",
    },
  },
  {
    id: "carp-fishing",
    slug: {
      en: "carp-fishing",
      fr: "peche-de-la-carpe",
      de: "karpfenangeln",
      es: "pesca-de-carpa",
    },
    title: {
      en: "Carp fishing gear",
      fr: "Matériel pour la pêche de la carpe",
      de: "Karpfen-Ausrüstung",
      es: "Equipo para pesca de carpa",
    },
    intro: {
      en: "Long-session carp gear — rods for distance, alarms for the bivvy, the basics that catch big fish.",
      fr: "Matériel pour sessions longues — cannes longue distance, détecteurs, les essentiels qui prennent du gros.",
      de: "Karpfen-Ausrüstung für lange Sessions.",
      es: "Equipo para sesiones largas de carpa.",
    },
    essential: [commonGear.carpRod, commonGear.spinningReel, commonGear.braidedLine],
    recommended: [commonGear.headlamp, commonGear.fluoroLeader],
    optional: [commonGear.polarized, commonGear.tackleBox],
    faqs: [
      {
        question: {
          en: "How many carp rods should I bring?",
          fr: "Combien de cannes carpe emporter ?",
          de: "Wie viele Karpfenruten?",
          es: "¿Cuántas cañas de carpa llevar?",
        },
        answer: {
          en: "Most carp lakes in Europe allow 2 to 3 rods per angler — check local rules.",
          fr: "La plupart des lacs autorisent 2 à 3 cannes par pêcheur — vérifier la règle locale.",
          de: "Meist sind 2 bis 3 Ruten erlaubt — lokale Regeln prüfen.",
          es: "Lo habitual son 2 a 3 cañas por pescador — consultar la normativa local.",
        },
      },
    ],
    metaTitle: {
      en: "Carp Fishing Gear: Rods, Reels and Tackle for Big Carp",
      fr: "Matériel pour la pêche de la carpe : cannes et accessoires",
      de: "Karpfen-Ausrüstung: Ruten, Rollen und Tackle",
      es: "Equipo de pesca de carpa: cañas, carretes y aparejos",
    },
    metaDescription: {
      en: "What to pack for a carp fishing trip: long-distance rods, reels, terminal tackle and bivvy basics.",
      fr: "Que prendre pour la pêche de la carpe : cannes longue distance et tackle.",
      de: "Was zum Karpfenangeln gehört.",
      es: "Qué llevar para pesca de carpa: cañas, carretes y aparejos.",
    },
  },
  {
    id: "travel-fishing-rod",
    slug: {
      en: "travel-fishing-rod",
      fr: "canne-de-peche-voyage",
      de: "reiseangelrute",
      es: "cana-de-pesca-de-viaje",
    },
    title: {
      en: "Travel fishing rod",
      fr: "Canne de pêche voyage",
      de: "Reiseangelrute",
      es: "Caña de pesca de viaje",
    },
    intro: {
      en: "Multi-piece rods that pack into a suitcase or carry-on, without sacrificing real fishing action.",
      fr: "Des cannes multi-brins qui rentrent en valise ou en cabine, sans sacrifier l'action.",
      de: "Mehrteilige Ruten für Koffer oder Handgepäck.",
      es: "Cañas multi-tramos para maleta o cabina, sin sacrificar la acción.",
    },
    essential: [commonGear.travelRod, commonGear.spinningReel, commonGear.tackleBox],
    recommended: [commonGear.rodCase, commonGear.fluoroLeader, commonGear.polarized],
    optional: [commonGear.headlamp],
    faqs: [
      {
        question: {
          en: "How many pieces should a travel rod have?",
          fr: "Combien de brins pour une canne voyage ?",
          de: "Wie viele Teile sollte eine Reiserute haben?",
          es: "¿Cuántos tramos debe tener una caña de viaje?",
        },
        answer: {
          en: "4 to 6 pieces packs small enough for most luggage while keeping a clean action.",
          fr: "4 à 6 brins rentrent dans la plupart des bagages tout en gardant une bonne action.",
          de: "4 bis 6 Teile passen in die meisten Gepäckstücke.",
          es: "De 4 a 6 tramos cabe en la mayoría de los equipajes.",
        },
      },
    ],
    metaTitle: {
      en: "Travel Fishing Rod: Best Multi-Piece Rods for Trips",
      fr: "Canne voyage : meilleures cannes multi-brins",
      de: "Reiseangelrute: beste mehrteilige Ruten",
      es: "Caña de viaje: mejores cañas multi-tramos",
    },
    metaDescription: {
      en: "How to choose a travel fishing rod that fits in your luggage and still fishes like a one-piece.",
      fr: "Comment choisir une canne voyage qui rentre en valise.",
      de: "So wählst du eine Reiserute.",
      es: "Cómo elegir una caña de viaje.",
    },
  },
  {
    id: "boat-fishing",
    slug: {
      en: "boat-fishing",
      fr: "peche-en-bateau",
      de: "bootsangeln",
      es: "pesca-en-barco",
    },
    title: {
      en: "Boat fishing gear",
      fr: "Matériel pour la pêche en bateau",
      de: "Bootsangel-Ausrüstung",
      es: "Equipo para pesca en barco",
    },
    intro: {
      en: "What to bring on a boat trip: lure selection, line, leader and the small kit that matters once you're offshore.",
      fr: "Quoi emporter en bateau : sélection de leurres, ligne, bas de ligne, petit matériel.",
      de: "Was du auf einer Bootstour brauchst.",
      es: "Qué llevar en una salida en barco.",
    },
    essential: [commonGear.boatJigs, commonGear.spinningReel, commonGear.braidedLine],
    recommended: [commonGear.fluoroLeader, commonGear.polarized, commonGear.pliers],
    optional: [commonGear.hatBuff, commonGear.headlamp],
    faqs: [
      {
        question: {
          en: "Do I need my own rod on a charter?",
          fr: "Faut-il sa propre canne pour un charter ?",
          de: "Brauche ich auf einer Charter eine eigene Rute?",
          es: "¿Necesito mi propia caña en un charter?",
        },
        answer: {
          en: "Most charters provide rods, but a personal travel rod often gives a better experience.",
          fr: "La plupart des charters fournissent le matériel, mais une canne perso améliore l'expérience.",
          de: "Die meisten Charter stellen Ruten, aber eigene sind oft besser.",
          es: "La mayoría de charters proporciona cañas, pero una propia mejora la experiencia.",
        },
      },
    ],
    metaTitle: {
      en: "Boat Fishing Gear: Jigs, Reels and Tackle for Offshore",
      fr: "Matériel pêche en bateau : jigs, moulinets et tackle",
      de: "Bootsangel-Ausrüstung: Jigs, Rollen und Tackle",
      es: "Equipo pesca en barco: jigs, carretes y aparejos",
    },
    metaDescription: {
      en: "What to bring on a fishing boat: jigs, reels, line and the essentials that make an offshore day work.",
      fr: "Que prendre sur un bateau de pêche : jigs, moulinets, ligne et essentiels.",
      de: "Was du auf das Angelboot mitnimmst.",
      es: "Qué llevar en barco: jigs, carretes, línea y esenciales.",
    },
  },
  {
    id: "sea-bass-fishing",
    slug: {
      en: "sea-bass-fishing",
      fr: "peche-du-bar",
      de: "wolfsbarschangeln",
      es: "pesca-de-lubina",
    },
    title: {
      en: "Sea bass fishing gear",
      fr: "Matériel pour la pêche du bar",
      de: "Wolfsbarsch-Angel-Ausrüstung",
      es: "Equipo para la pesca de lubina",
    },
    intro: {
      en: "Specialist setups for European sea bass — lures, line and the right rod for shore and boat.",
      fr: "Setups spécialisés pour le bar européen — leurres, ligne et canne adaptée.",
      de: "Spezialisierte Ausrüstung für den europäischen Wolfsbarsch.",
      es: "Equipos especializados para la lubina europea.",
    },
    essential: [commonGear.bassLures, commonGear.spinningReel, commonGear.braidedLine],
    recommended: [commonGear.fluoroLeader, commonGear.polarized, commonGear.waders],
    optional: [commonGear.headlamp, commonGear.hatBuff],
    faqs: [
      {
        question: {
          en: "When is the best time of day for sea bass?",
          fr: "À quel moment de la journée pêcher le bar ?",
          de: "Beste Tageszeit für Wolfsbarsch?",
          es: "¿Mejor momento del día para la lubina?",
        },
        answer: {
          en: "Dawn and dusk around moving tides are usually the most productive.",
          fr: "L'aube et le crépuscule sur marée en mouvement sont les plus productifs.",
          de: "Dämmerung bei laufender Tide ist meist am besten.",
          es: "Amanecer y atardecer con marea en movimiento son los más productivos.",
        },
      },
    ],
    metaTitle: {
      en: "Sea Bass Fishing Gear: Lures, Rods & Reels for European Bass",
      fr: "Matériel pêche du bar : leurres, cannes et moulinets",
      de: "Wolfsbarsch-Angel-Ausrüstung: Köder, Ruten und Rollen",
      es: "Equipo pesca lubina: señuelos, cañas y carretes",
    },
    metaDescription: {
      en: "Choose the right lures, rods and lines for European sea bass — shore and boat.",
      fr: "Choisir les bons leurres, cannes et lignes pour le bar européen.",
      de: "Köder, Ruten und Schnüre für den europäischen Wolfsbarsch.",
      es: "Elige los señuelos, cañas y líneas para la lubina europea.",
    },
  },
];

export function getGearPageBySlug(
  slug: string,
  locale: "en" | "de" | "fr" | "es"
): GearPage | undefined {
  return gearPages.find(
    (g) => (g.slug[locale] ?? g.slug.en).toLowerCase() === slug.toLowerCase()
  );
}
