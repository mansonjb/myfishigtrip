// Content for the Hookline-style homepage (English).
// Spots, products and posts are intentionally US-centric since this is the
// primary anglophone landing — they're plain content data, not part of our
// localized router-driven spot/country dataset.

export type V2Spot = {
  num: string;
  name: string;
  region: string;
  type: string;
  season: string;
  fish: string;
  difficulty: string;
  license: string;
  desc: string;
  tags: string[];
  bg: string;
};

export const V2_SPOTS: V2Spot[] = [
  {
    num: "01",
    name: "Henrys Fork",
    region: "Idaho, USA",
    type: "Spring creek",
    season: "Jun — Oct",
    fish: "Rainbow Trout, Brown Trout",
    difficulty: "Expert",
    license: "Idaho fishing license required",
    desc: "A legendary tailwater with weed-rich riffles and selective fish. Tricos, PMDs and terrestrials all season. Wading is gentle but reading drift is everything.",
    tags: ["Fly", "Wading", "Catch & Release"],
    bg: "linear-gradient(180deg, #5e8f76 0%, #3a604f 60%, #1d3326 100%)",
  },
  {
    num: "02",
    name: "Outer Banks",
    region: "North Carolina",
    type: "Saltwater surf",
    season: "Year-round",
    fish: "Red Drum, Striped Bass, Bluefish",
    difficulty: "Advanced",
    license: "NC coastal recreational license",
    desc: "Endless beaches, deep sloughs and feeding stripers at first light. Long rods, heavy weights and a 4x4 will get you to the fish before the crowds do.",
    tags: ["Saltwater", "Surfcasting", "Beach"],
    bg: "linear-gradient(180deg, #3b6a78 0%, #244e5a 60%, #0e2a33 100%)",
  },
  {
    num: "03",
    name: "Lake Okeechobee",
    region: "Florida",
    type: "Shallow lake",
    season: "Year-round",
    fish: "Largemouth Bass, Crappie",
    difficulty: "Intermediate",
    license: "Florida freshwater license",
    desc: "A vast bass factory. Topwater in the lily pads at dawn, then flipping plastics into the heaviest cover you can find. Best months: February to May.",
    tags: ["Bass", "Topwater", "Boat"],
    bg: "linear-gradient(180deg, #6e7a3a 0%, #4d5522 60%, #2a2913 100%)",
  },
  {
    num: "04",
    name: "Lake Tahoe",
    region: "California / Nevada",
    type: "Alpine lake",
    season: "May — Sep",
    fish: "Mackinaw, Kokanee, Rainbow",
    difficulty: "Intermediate",
    license: "CA or NV license + state stamps",
    desc: "Crystal-clear depths up to 500 m. Trolling deep at first light for lake trout, then sight-fishing the rocky margins later. Bring layers — mornings are cold.",
    tags: ["Trolling", "Boat", "Deep"],
    bg: "linear-gradient(180deg, #2a5a6b 0%, #1a3c47 60%, #0e2a33 100%)",
  },
  {
    num: "05",
    name: "Florida Keys",
    region: "Florida",
    type: "Flats",
    season: "Mar — Aug",
    fish: "Tarpon, Bonefish, Permit",
    difficulty: "Expert",
    license: "FL saltwater license",
    desc: "The grand slam capital. Sight fishing on white sand flats, a guide poling the skiff while you wait for a shot at a 100-pound tarpon. Patience and accuracy first.",
    tags: ["Saltwater", "Sight", "Skiff"],
    bg: "linear-gradient(180deg, #a85a3c 0%, #6e3c28 60%, #2a1d15 100%)",
  },
];

export type V2Tab = { id: string; label: string; icon: string };

export const V2_TABS: V2Tab[] = [
  { id: "bass", label: "Bass & Predators", icon: "M2 12 Q8 4 14 12 L18 10 L18 14 L14 12 Q8 20 2 12 Z" },
  { id: "salt", label: "Saltwater", icon: "M2 14 Q5 11 8 14 T14 14 T20 14 M2 17 Q5 14 8 17 T14 17 T20 17" },
  { id: "fly", label: "Fly Fishing", icon: "M11 3 L13 3 L13 11 L18 13 L18 15 L13 14 L13 19 L11 19 L11 14 L6 15 L6 13 L11 11 Z" },
  { id: "carp", label: "Carp & Coarse", icon: "M3 11 Q9 5 15 11 L19 9 L19 13 L15 11 Q9 17 3 11 Z" },
];

export type V2Product = {
  brand: string;
  name: string;
  price: string;
  strike?: string;
  rating: number;
  count: number;
  tag: string;
  sku: string;
};

export const V2_PRODUCTS: Record<string, V2Product[]> = {
  bass: [
    { brand: "Daiwa", name: "Tatula Elite Spinning 7'6\" M", price: "$169", strike: "$199", rating: 4.6, count: 312, tag: "Top 1", sku: "SPIN-210" },
    { brand: "Shimano", name: "Stradic FL 3000 Spinning Reel", price: "$229", strike: "$259", rating: 4.8, count: 1240, tag: "Best", sku: "STR-3000" },
    { brand: "Sufix", name: "832 Advanced Braid 150yd", price: "$23", rating: 4.7, count: 2103, tag: "Deal", sku: "TR-832" },
    { brand: "Keitech", name: "Easy Shiner 4\" — 6 pack", price: "$11", rating: 4.9, count: 4520, tag: "Editor pick", sku: "KT-ES4" },
  ],
  salt: [
    { brand: "Penn", name: "Battle III 6000 Spinning Reel", price: "$189", strike: "$229", rating: 4.7, count: 870, tag: "Best", sku: "PN-6000" },
    { brand: "St. Croix", name: "Mojo Surf 10' MH 2-pc", price: "$249", rating: 4.5, count: 240, tag: "Surf", sku: "SK-NAJA" },
    { brand: "Hogy", name: "Pro Tail Eel 5\" — 3 pack", price: "$14", rating: 4.8, count: 3100, tag: "Top 2", sku: "FI-BM120" },
    { brand: "Plano", name: "Edge Saltwater 3700 box", price: "$32", rating: 4.4, count: 510, tag: "Kit", sku: "PL-KIT18" },
  ],
  fly: [
    { brand: "Sage", name: "Foundation 9' #5 4-piece", price: "$329", rating: 4.9, count: 180, tag: "Top 1", sku: "SG-F95" },
    { brand: "Rio", name: "Gold WF5F Floating Line", price: "$89", rating: 4.8, count: 920, tag: "Best", sku: "RIO-G5" },
    { brand: "Simms", name: "Freestone Stockingfoot Waders", price: "$349", strike: "$399", rating: 4.7, count: 410, tag: "Wading", sku: "SI-FS" },
    { brand: "Umpqua", name: "Dry Fly Selection — 64 flies", price: "$49", rating: 4.6, count: 230, tag: "Box", sku: "DV-64" },
  ],
  carp: [
    { brand: "Fox", name: "EOS Pro 12ft 3lb — pair", price: "$169", rating: 4.7, count: 740, tag: "Top 1", sku: "FX-EOS" },
    { brand: "Nash", name: "Titan Hide XL Bivvy", price: "$459", strike: "$529", rating: 4.9, count: 290, tag: "Shelter", sku: "NA-TIT" },
    { brand: "Korda", name: "Krill Active Pellets 1kg", price: "$12", rating: 4.8, count: 1820, tag: "Bait", sku: "KO-KP1" },
    { brand: "Delkim", name: "TXi-D Plus Alarms x3", price: "$389", rating: 4.9, count: 612, tag: "Pro", sku: "DK-TXI" },
  ],
};

export type V2Post = {
  cat: string;
  title: string;
  excerpt: string;
  img: string;
  label: string;
};

export const V2_POSTS: V2Post[] = [
  {
    cat: "Guide",
    title: "Reading the tides like a striper guide",
    excerpt: "Phase, current, slack: a quick framework for picking the right hour and the right rock on the Atlantic coast.",
    img: "https://images.unsplash.com/photo-1465800872432-a801b6a9b39d?w=1200&q=80",
    label: "GUIDE — SALT",
  },
  {
    cat: "Gear",
    title: "Braid or fluorocarbon: which leader wins?",
    excerpt: "Diameter, sensitivity and stealth across three real scenarios in clear and stained water for bass.",
    img: "https://images.unsplash.com/photo-1509817988-7f0c4e7d6e1d?w=1200&q=80",
    label: "GEAR",
  },
  {
    cat: "Spot",
    title: "A June morning on Henrys Fork",
    excerpt: "Field notes from a fly session during the PMD hatch. Flies that worked, beats to target, the mistakes we made.",
    img: "https://images.unsplash.com/photo-1499242611767-cf8b9be02854?w=1200&q=80",
    label: "FIELD NOTES",
  },
];

// Spot images (replaces faux gradients with real lake/sea photos)
export const V2_SPOT_IMAGES: Record<string, string> = {
  "01": "https://images.unsplash.com/photo-1499242611767-cf8b9be02854?w=1400&q=80", // fly fishing river
  "02": "https://images.unsplash.com/photo-1530177084812-c7c6c0e6e8a4?w=1400&q=80", // beach surf
  "03": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1400&q=80", // bass lake
  "04": "https://images.unsplash.com/photo-1488114013510-0d6f70bcec80?w=1400&q=80", // alpine lake
  "05": "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1400&q=80", // flats sunset
};
