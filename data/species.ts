import { FishSpecies } from "@/types";
import { commonGear } from "./gear-items";

export const species: FishSpecies[] = [
  {
    id: "sea-bass",
    slug: {
      en: "sea-bass",
      fr: "bar",
      de: "wolfsbarsch",
      es: "lubina",
    },
    name: {
      en: "Sea bass",
      fr: "Bar",
      de: "Wolfsbarsch",
      es: "Lubina",
    },
    description: {
      en: "European sea bass is the iconic predator of the Atlantic and Mediterranean coastlines. It hunts in moving water, on broken bottoms and around structure.",
      fr: "Le bar européen est le prédateur emblématique des côtes atlantiques et méditerranéennes. Il chasse dans les courants, sur fonds variés et autour des structures.",
      de: "Der europäische Wolfsbarsch ist der ikonische Raubfisch der Atlantik- und Mittelmeerküsten.",
      es: "La lubina europea es el depredador emblemático de las costas atlánticas y mediterráneas.",
    },
    bestDestinations: ["portugal", "france", "spain", "morocco"],
    bestSeason: {
      en: "May to November on the Atlantic. Year-round in the Med with peaks Apr–Jun and Sep–Nov.",
      fr: "Mai à novembre sur l'Atlantique. Toute l'année en Méditerranée, pics avril–juin et septembre–novembre.",
      de: "Mai bis November am Atlantik.",
      es: "De mayo a noviembre en el Atlántico.",
    },
    recommendedGear: [
      commonGear.bassLures,
      commonGear.spinningReel,
      commonGear.braidedLine,
      commonGear.fluoroLeader,
    ],
    metaTitle: {
      en: "Best Places to Fish for Sea Bass: Trips, Seasons & Gear",
      fr: "Meilleurs spots pour pêcher le bar : voyages, saisons, matériel",
      de: "Beste Plätze zum Wolfsbarschangeln: Reisen, Saisons, Ausrüstung",
      es: "Mejores lugares para pescar lubina: viajes, temporadas, equipo",
    },
    metaDescription: {
      en: "Where to catch European sea bass, when to go, and the gear that works — Atlantic, Mediterranean and beyond.",
      fr: "Où pêcher le bar européen, quand y aller et le matériel qui marche.",
      de: "Wo und wann auf Wolfsbarsch — und welche Ausrüstung.",
      es: "Dónde y cuándo pescar lubina y qué equipo usar.",
    },
    heroImage:
      "https://images.unsplash.com/photo-1545153976-3a78bdaef3aa?w=1600&q=80",
  },
  {
    id: "carp",
    slug: {
      en: "carp",
      fr: "carpe",
      de: "karpfen",
      es: "carpa",
    },
    name: {
      en: "Carp",
      fr: "Carpe",
      de: "Karpfen",
      es: "Carpa",
    },
    description: {
      en: "Common, mirror and leather carp are the freshwater bucket-list fish for European anglers. Patient sessions, big rewards.",
      fr: "Carpe commune, miroir et cuir — la pêche au gros emblématique d'eau douce en Europe.",
      de: "Schuppen-, Spiegel- und Lederkarpfen — die Süßwasser-Trophäen Europas.",
      es: "Carpa común, espejo y cuero — el gran objetivo de agua dulce en Europa.",
    },
    bestDestinations: ["france", "spain"],
    bestSeason: {
      en: "April to October. Pre-spawn May and post-spawn July are peak.",
      fr: "D'avril à octobre. Pré-fraie en mai et post-fraie en juillet sont les pics.",
      de: "April bis Oktober.",
      es: "De abril a octubre.",
    },
    recommendedGear: [
      commonGear.carpRod,
      commonGear.spinningReel,
      commonGear.braidedLine,
      commonGear.headlamp,
    ],
    metaTitle: {
      en: "Best Carp Fishing Lakes: France, Spain and Beyond",
      fr: "Meilleurs lacs à carpe : France, Espagne et ailleurs",
      de: "Beste Karpfenseen: Frankreich, Spanien und mehr",
      es: "Mejores lagos de carpa: Francia, España y más",
    },
    metaDescription: {
      en: "Where to fish for carp in Europe, the right gear and the best months for big mirrors and commons.",
      fr: "Où pêcher la carpe en Europe, le bon matériel et les meilleurs mois.",
      de: "Wo Karpfen angeln, welches Tackle, beste Monate.",
      es: "Dónde pescar carpa en Europa y el mejor equipo.",
    },
    heroImage:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1600&q=80",
  },
  {
    id: "trout",
    slug: {
      en: "trout",
      fr: "truite",
      de: "forelle",
      es: "trucha",
    },
    name: {
      en: "Trout",
      fr: "Truite",
      de: "Forelle",
      es: "Trucha",
    },
    description: {
      en: "Brown trout in alpine and Pyrenean streams, rainbow and sea trout on rivers and lakes — the classic fly-fishing target.",
      fr: "Fario en torrent alpin et pyrénéen, arc-en-ciel et truite de mer — la cible classique à la mouche.",
      de: "Bachforelle in Alpenbächen, Regenbogenforelle in Seen — der Klassiker beim Fliegenfischen.",
      es: "Trucha común en arroyos alpinos y pirenaicos, arco iris en ríos y lagos.",
    },
    bestDestinations: ["france", "spain"],
    bestSeason: {
      en: "Opening in mid-March through end of September depending on the region.",
      fr: "Ouverture de mi-mars à fin septembre selon les régions.",
      de: "Mitte März bis Ende September.",
      es: "De mediados de marzo a finales de septiembre según la región.",
    },
    recommendedGear: [
      commonGear.flyRod,
      commonGear.fluoroLeader,
      commonGear.waders,
      commonGear.polarized,
    ],
    metaTitle: {
      en: "Best Places to Fish for Trout: Pyrenees, Alps & More",
      fr: "Meilleurs spots pour la truite : Pyrénées, Alpes et plus",
      de: "Beste Forellengewässer: Pyrenäen, Alpen und mehr",
      es: "Mejores lugares para trucha: Pirineos, Alpes y más",
    },
    metaDescription: {
      en: "Where, when and how to fish for trout in Europe — fly fishing, gear and seasons.",
      fr: "Où, quand et comment pêcher la truite en Europe.",
      de: "Wo, wann und wie Forellen angeln in Europa.",
      es: "Dónde, cuándo y cómo pescar trucha en Europa.",
    },
    heroImage:
      "https://images.unsplash.com/photo-1481244216685-bff5ee0d34bd?w=1600&q=80",
  },
  {
    id: "tarpon",
    slug: {
      en: "tarpon",
      fr: "tarpon",
      de: "tarpun",
      es: "tarpon",
    },
    name: {
      en: "Tarpon",
      fr: "Tarpon",
      de: "Tarpun",
      es: "Tarpón",
    },
    description: {
      en: "The silver king. Acrobatic, powerful and the dream of saltwater anglers worldwide.",
      fr: "Le roi argenté. Acrobatique, puissant et rêvé par les pêcheurs en mer du monde entier.",
      de: "Der Silberkönig. Akrobatisch und kraftvoll.",
      es: "El rey plateado. Acrobático y potente.",
    },
    bestDestinations: ["portugal"],
    bestSeason: {
      en: "April to August in Florida and the Gulf. Late summer in West Africa.",
      fr: "Avril à août en Floride et dans le Golfe. Fin d'été en Afrique de l'Ouest.",
      de: "April bis August in Florida.",
      es: "De abril a agosto en Florida.",
    },
    recommendedGear: [
      commonGear.flyRod,
      commonGear.fluoroLeader,
      commonGear.polarized,
      commonGear.boatJigs,
    ],
    metaTitle: {
      en: "Best Places to Fish for Tarpon: Trips, Seasons & Gear",
      fr: "Meilleurs spots pour le tarpon : voyages, saisons, matériel",
      de: "Beste Plätze für Tarpun: Reisen, Saisons, Ausrüstung",
      es: "Mejores lugares para pescar tarpón: viajes, temporadas, equipo",
    },
    metaDescription: {
      en: "Where to chase tarpon — best months, top destinations, gear, and what a tarpon trip really looks like.",
      fr: "Où pêcher le tarpon — meilleurs mois, destinations, matériel.",
      de: "Wo Tarpun angeln, beste Monate und Tackle.",
      es: "Dónde pescar tarpón, mejores meses y equipo.",
    },
    heroImage:
      "https://images.unsplash.com/photo-1545816250-e12bedba42ba?w=1600&q=80",
  },
  {
    id: "pike",
    slug: {
      en: "pike",
      fr: "brochet",
      de: "hecht",
      es: "lucio",
    },
    name: {
      en: "Pike",
      fr: "Brochet",
      de: "Hecht",
      es: "Lucio",
    },
    description: {
      en: "Northern pike is the apex freshwater predator of European lakes and slow rivers — explosive strikes on big lures.",
      fr: "Le brochet est le prédateur ultime des lacs européens et rivières lentes — attaques explosives sur gros leurres.",
      de: "Der Hecht ist der Spitzenräuber europäischer Seen und langsamer Flüsse.",
      es: "El lucio es el depredador supremo de los lagos europeos y ríos lentos.",
    },
    bestDestinations: ["france"],
    bestSeason: {
      en: "Spring opening and autumn cooldown are peak. Many waters close late winter to early spring.",
      fr: "Ouverture printanière et refroidissement automnal sont les pics.",
      de: "Frühling und Herbst sind am besten.",
      es: "Primavera y otoño son los mejores momentos.",
    },
    recommendedGear: [
      commonGear.spinningReel,
      commonGear.braidedLine,
      commonGear.fluoroLeader,
      commonGear.polarized,
    ],
    metaTitle: {
      en: "Best Pike Fishing Destinations: Lakes, Seasons & Gear",
      fr: "Meilleures destinations brochet : lacs, saisons, matériel",
      de: "Beste Hechtziele: Seen, Saisons, Ausrüstung",
      es: "Mejores destinos para el lucio: lagos, temporadas, equipo",
    },
    metaDescription: {
      en: "Where and when to fish for pike in Europe — lakes, gear and seasonal tips.",
      fr: "Où et quand pêcher le brochet en Europe.",
      de: "Wo und wann auf Hecht angeln.",
      es: "Dónde y cuándo pescar lucio en Europa.",
    },
    heroImage:
      "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1600&q=80",
  },
];

export function getSpeciesBySlug(
  slug: string,
  locale: "en" | "de" | "fr" | "es"
): FishSpecies | undefined {
  return species.find(
    (s) => (s.slug[locale] ?? s.slug.en).toLowerCase() === slug.toLowerCase()
  );
}

export function getSpeciesById(id: string): FishSpecies | undefined {
  return species.find((s) => s.id === id);
}
