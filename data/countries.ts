import { Country } from "@/types";

export const countries: Country[] = [
  {
    id: "portugal",
    slug: { en: "portugal", fr: "portugal", de: "portugal", es: "portugal" },
    name: { en: "Portugal", fr: "Portugal", de: "Portugal", es: "Portugal" },
    continent: "Europe",
    intro: {
      en: "Portugal offers some of Europe's most varied fishing — from the wild Atlantic cliffs of the Algarve to the deep waters of Madeira and the rocky reefs of the Azores. Anglers come for sea bass, dorado, tuna, and big game.",
      fr: "Le Portugal offre l'une des pêches les plus variées d'Europe — des falaises atlantiques sauvages de l'Algarve aux eaux profondes de Madère et aux récifs rocheux des Açores. Les pêcheurs viennent pour le bar, la dorade, le thon et le big game.",
      de: "Portugal bietet einige der vielfältigsten Angelgewässer Europas — von den wilden Atlantikklippen der Algarve bis zu den tiefen Gewässern Madeiras und den felsigen Riffen der Azoren.",
      es: "Portugal ofrece algunas de las pescas más variadas de Europa — desde los salvajes acantilados atlánticos del Algarve hasta las profundas aguas de Madeira y los arrecifes rocosos de las Azores.",
    },
    bestSeason: {
      en: "Year-round. Sea bass peaks Sep–Dec, tuna and marlin May–Oct.",
      fr: "Toute l'année. Bar de septembre à décembre, thon et marlin de mai à octobre.",
      de: "Ganzjährig. Wolfsbarsch von Sep bis Dez, Thunfisch und Marlin von Mai bis Okt.",
      es: "Todo el año. Lubina de sep a dic, atún y marlín de mayo a oct.",
    },
    fishingTypes: ["sea", "surfcasting", "shore", "boat", "big-game"],
    mainSpecies: ["sea-bass", "tarpon", "bass", "tuna"],
    licenseInfo: {
      en: "A recreational sea fishing license is required for shore and boat fishing. Apply online via the IPMA or local tourist offices.",
      fr: "Un permis de pêche récréative en mer est requis pour la pêche du bord et en bateau. Demande en ligne via l'IPMA.",
      de: "Eine Angellizenz ist für Uferangeln und Bootsangeln erforderlich. Online über IPMA beantragen.",
      es: "Se requiere una licencia recreativa de pesca marítima. Solicitud en línea a través de IPMA.",
    },
    metaTitle: {
      en: "Best Fishing Trips in Portugal: Spots, Stays, Seasons & Gear",
      fr: "Voyages de pêche au Portugal : spots, hébergements, saisons et matériel",
      de: "Angelreisen in Portugal: Plätze, Unterkünfte, Saisons und Ausrüstung",
      es: "Viajes de pesca en Portugal: lugares, alojamientos, temporadas y equipo",
    },
    metaDescription: {
      en: "Plan your fishing trip to Portugal. Discover the best spots in the Algarve, Madeira and the Azores, nearby stays, tide tips and recommended gear.",
      fr: "Préparez votre voyage de pêche au Portugal. Découvrez les meilleurs spots de l'Algarve, de Madère et des Açores, les hébergements et le matériel.",
      de: "Plane deine Angelreise nach Portugal. Entdecke die besten Plätze in der Algarve, Madeira und den Azoren.",
      es: "Planifica tu viaje de pesca a Portugal. Descubre los mejores lugares en el Algarve, Madeira y las Azores.",
    },
    heroImage:
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=1600&q=80",
  },
  {
    id: "morocco",
    slug: { en: "morocco", fr: "maroc", de: "marokko", es: "marruecos" },
    name: { en: "Morocco", fr: "Maroc", de: "Marokko", es: "Marruecos" },
    continent: "Africa",
    intro: {
      en: "Morocco's Atlantic coast is a surfcasting paradise. Long sandy beaches, rocky headlands and warm currents host meagre, sea bream, sea bass and pelagic species — all under big skies and easy logistics.",
      fr: "La côte atlantique du Maroc est un paradis du surfcasting. Longues plages de sable, pointes rocheuses et courants chauds accueillent maigres, dorades, bars et pélagiques.",
      de: "Marokkos Atlantikküste ist ein Paradies für Brandungsangler. Lange Sandstrände, felsige Vorgebirge und warme Strömungen beherbergen viele Arten.",
      es: "La costa atlántica de Marruecos es un paraíso del surfcasting. Largas playas de arena, cabos rocosos y corrientes cálidas albergan corvinas, doradas, lubinas y pelágicos.",
    },
    bestSeason: {
      en: "Best from September to April. Meagre and sea bream peak in autumn.",
      fr: "De septembre à avril. Pic du maigre et de la dorade en automne.",
      de: "Am besten von September bis April.",
      es: "De septiembre a abril. Pico de corvina y dorada en otoño.",
    },
    fishingTypes: ["surfcasting", "sea", "shore", "boat"],
    mainSpecies: ["sea-bass", "bass"],
    licenseInfo: {
      en: "Shore fishing generally does not require a license. For boat charters, the operator handles permits.",
      fr: "La pêche du bord ne nécessite généralement pas de permis. Pour le bateau, c'est le loueur qui gère.",
      de: "Uferangeln benötigt in der Regel keine Lizenz. Bootscharter regeln Genehmigungen selbst.",
      es: "La pesca desde la orilla normalmente no requiere licencia. Para barcos, lo gestiona el operador.",
    },
    metaTitle: {
      en: "Fishing Trips in Morocco: Best Spots, Surfcasting & Stays",
      fr: "Voyages de pêche au Maroc : meilleurs spots, surfcasting et séjours",
      de: "Angelreisen in Marokko: beste Plätze, Brandungsangeln und Unterkünfte",
      es: "Viajes de pesca en Marruecos: mejores lugares, surfcasting y alojamientos",
    },
    metaDescription: {
      en: "Discover the best surfcasting and sea fishing spots in Morocco: Taghazout, Essaouira and beyond. Stays, gear and seasonal tips.",
      fr: "Découvrez les meilleurs spots de surfcasting et de pêche en mer au Maroc : Taghazout, Essaouira et plus.",
      de: "Entdecke die besten Brandungs- und Meeresangelplätze in Marokko: Taghazout, Essaouira und mehr.",
      es: "Descubre los mejores lugares de surfcasting y pesca en mar en Marruecos: Taghazout, Essaouira y más.",
    },
    heroImage:
      "https://images.unsplash.com/photo-1577244039478-87bef74dfeb6?w=1600&q=80",
  },
  {
    id: "france",
    slug: { en: "france", fr: "france", de: "frankreich", es: "francia" },
    name: { en: "France", fr: "France", de: "Frankreich", es: "Francia" },
    continent: "Europe",
    intro: {
      en: "France packs a stunning range of fisheries into one country: Atlantic sea bass, big Brittany pollack, Île de Ré flats, world-class carp lakes in the Centre region, and trout streams in the Pyrenees and Alps.",
      fr: "La France offre une diversité incroyable : bar atlantique, lieu en Bretagne, plateaux de l'Île de Ré, lacs à carpes de classe mondiale, truite des Pyrénées et des Alpes.",
      de: "Frankreich vereint eine erstaunliche Vielfalt: Atlantik-Wolfsbarsch, Pollack in der Bretagne, Karpfenseen und Forellenbäche.",
      es: "Francia ofrece una diversidad asombrosa: lubina atlántica, abadejo en Bretaña, lagos de carpa de clase mundial, truchas en los Pirineos y los Alpes.",
    },
    bestSeason: {
      en: "Sea bass May–Nov. Carp Apr–Oct. Trout opens mid-March.",
      fr: "Bar de mai à novembre. Carpe d'avril à octobre. Truite ouverture mi-mars.",
      de: "Wolfsbarsch Mai–Nov. Karpfen Apr–Okt. Forellen ab Mitte März.",
      es: "Lubina de mayo a nov. Carpa de abr a oct. Trucha desde mediados de marzo.",
    },
    fishingTypes: ["sea", "carp", "trout", "fly", "bass", "shore"],
    mainSpecies: ["sea-bass", "carp", "trout", "pike"],
    licenseInfo: {
      en: "Freshwater fishing requires a national 'carte de pêche' from the local AAPPMA. Sea fishing is generally free for shore.",
      fr: "La pêche en eau douce nécessite une carte de pêche AAPPMA. La pêche en mer du bord est généralement libre.",
      de: "Süßwasserangeln benötigt eine 'carte de pêche'. Meeresangeln vom Ufer ist meist frei.",
      es: "La pesca en agua dulce requiere una 'carte de pêche'. La pesca marítima desde orilla suele ser libre.",
    },
    metaTitle: {
      en: "Best Fishing Trips in France: Spots, Carp Lakes, Bass & Trout",
      fr: "Voyages de pêche en France : spots, lacs à carpe, bar et truite",
      de: "Angelreisen in Frankreich: Plätze, Karpfenseen, Wolfsbarsch und Forelle",
      es: "Viajes de pesca en Francia: lugares, lagos de carpa, lubina y trucha",
    },
    metaDescription: {
      en: "Plan a fishing trip to France. Sea bass on the Atlantic, world-class carp lakes, fly fishing in the Pyrenees and Alps. Spots, stays and gear.",
      fr: "Préparez votre voyage de pêche en France. Bar sur l'Atlantique, lacs à carpe, pêche à la mouche.",
      de: "Plane deine Angelreise nach Frankreich. Wolfsbarsch am Atlantik, Karpfenseen, Fliegenfischen.",
      es: "Planifica tu viaje de pesca a Francia. Lubina en el Atlántico, lagos de carpa, pesca con mosca.",
    },
    heroImage:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&q=80",
  },
  {
    id: "spain",
    slug: { en: "spain", fr: "espagne", de: "spanien", es: "espana" },
    name: { en: "Spain", fr: "Espagne", de: "Spanien", es: "España" },
    continent: "Europe",
    intro: {
      en: "Spain ranges from the Atlantic surf of Galicia to the Mediterranean cliffs of the Costa Brava and the volcanic waters of the Canary Islands. Big tuna, dentex, sea bass and amberjack.",
      fr: "L'Espagne va du surf atlantique de Galice aux falaises méditerranéennes de la Costa Brava et aux eaux volcaniques des Canaries.",
      de: "Spanien reicht von der Atlantikbrandung Galiciens bis zu den mediterranen Klippen der Costa Brava und den Kanarischen Inseln.",
      es: "España va desde el surf atlántico de Galicia hasta los acantilados mediterráneos de la Costa Brava y las aguas volcánicas de las Canarias.",
    },
    bestSeason: {
      en: "Mediterranean: May–Oct. Atlantic: year-round. Tuna peak Jun–Sep.",
      fr: "Méditerranée : mai–oct. Atlantique : toute l'année. Thon pic juin–sept.",
      de: "Mittelmeer: Mai–Okt. Atlantik: ganzjährig. Thunfisch Jun–Sep.",
      es: "Mediterráneo: may–oct. Atlántico: todo el año. Atún jun–sep.",
    },
    fishingTypes: ["sea", "shore", "boat", "big-game", "surfcasting"],
    mainSpecies: ["sea-bass", "tuna"],
    licenseInfo: {
      en: "A regional recreational sea fishing license is required (each autonomous community issues its own).",
      fr: "Une licence régionale de pêche maritime de loisir est requise.",
      de: "Eine regionale Angellizenz ist erforderlich.",
      es: "Se requiere una licencia regional de pesca marítima recreativa.",
    },
    metaTitle: {
      en: "Best Fishing Trips in Spain: Costa Brava, Canary Islands & More",
      fr: "Voyages de pêche en Espagne : Costa Brava, Canaries et plus",
      de: "Angelreisen in Spanien: Costa Brava, Kanaren und mehr",
      es: "Viajes de pesca en España: Costa Brava, Canarias y más",
    },
    metaDescription: {
      en: "Discover the best fishing in Spain — from the Costa Brava to the Canary Islands. Sea bass, tuna, dentex, with stays and gear tips.",
      fr: "Découvrez les meilleurs spots de pêche en Espagne — Costa Brava, Canaries.",
      de: "Entdecke das beste Angeln in Spanien — Costa Brava, Kanaren.",
      es: "Descubre la mejor pesca en España — Costa Brava, Canarias.",
    },
    heroImage:
      "https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?w=1600&q=80",
  },
  {
    id: "norway",
    slug: { en: "norway", fr: "norvege", de: "norwegen", es: "noruega" },
    name: { en: "Norway", fr: "Norvège", de: "Norwegen", es: "Noruega" },
    continent: "Europe",
    intro: {
      en: "Norway is a bucket-list cold-water fishery. The Lofoten islands and Helgeland coast deliver giant cod, coalfish, halibut and salmon in fjords carved between mountains.",
      fr: "La Norvège est une destination incontournable. Les îles Lofoten et la côte d'Helgeland offrent cabillauds géants, lieus, flétans et saumons dans des fjords.",
      de: "Norwegen ist ein Muss für Kaltwasserangler. Lofoten und Helgeland bieten riesige Dorsche, Köhler, Heilbutt und Lachs.",
      es: "Noruega es un destino imprescindible. Las Lofoten y la costa de Helgeland ofrecen bacalaos gigantes, carboneros, halibuts y salmones.",
    },
    bestSeason: {
      en: "Cod skrei Feb–Apr, halibut and coalfish May–Sep, salmon Jun–Aug.",
      fr: "Skrei févr–avr, flétan et lieu mai–sept, saumon juin–août.",
      de: "Skrei Feb–Apr, Heilbutt und Köhler Mai–Sep, Lachs Jun–Aug.",
      es: "Bacalao skrei feb–abr, halibut y carbonero may–sep, salmón jun–ago.",
    },
    fishingTypes: ["sea", "boat", "fly"],
    mainSpecies: ["sea-bass"],
    licenseInfo: {
      en: "Saltwater fishing is free for tourists with rod and reel, but salmon, sea trout and arctic char require a license.",
      fr: "La pêche en mer est libre pour les touristes (canne), mais saumon, truite de mer et omble nécessitent un permis.",
      de: "Meeresangeln ist für Touristen frei, Lachs/Meerforelle/Saibling brauchen Lizenz.",
      es: "La pesca en mar es libre para turistas; salmón, trucha marina y carbonero requieren licencia.",
    },
    metaTitle: {
      en: "Fishing Trips in Norway: Lofoten, Cod & Halibut Spots",
      fr: "Voyages de pêche en Norvège : Lofoten, cabillaud et flétan",
      de: "Angelreisen in Norwegen: Lofoten, Dorsch und Heilbutt",
      es: "Viajes de pesca en Noruega: Lofoten, bacalao y halibut",
    },
    metaDescription: {
      en: "Plan your fishing trip to Norway. Lofoten, Helgeland and the Arctic — giant cod, halibut, salmon. Spots, lodges and gear.",
      fr: "Préparez votre voyage de pêche en Norvège. Lofoten, Helgeland, cabillaud, flétan, saumon.",
      de: "Plane deine Angelreise nach Norwegen. Lofoten, Helgeland, Dorsch, Heilbutt, Lachs.",
      es: "Planifica tu viaje de pesca a Noruega. Lofoten, Helgeland, bacalao, halibut, salmón.",
    },
    heroImage:
      "https://images.unsplash.com/photo-1543968996-ee822b8176ba?w=1600&q=80",
  },
];

export function getCountryById(id: string): Country | undefined {
  return countries.find((c) => c.id === id);
}

export function getCountryBySlug(
  slug: string,
  locale: "en" | "de" | "fr" | "es"
): Country | undefined {
  return countries.find(
    (c) => (c.slug[locale] ?? c.slug.en).toLowerCase() === slug.toLowerCase()
  );
}
