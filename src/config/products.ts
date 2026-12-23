import type { DiscoverySet, Family, FamilyInfo, Product, ProductType } from "@/types/product";

/**
 * Product catalogue. All scents, names and prices are fictional demo data.
 * To load a reseller's stock, replace this array (and the images in
 * /public/images/bottles) and nothing else needs to change.
 */

const bottle = (id: string) => `/images/bottles/${id}.svg`;

export const families: FamilyInfo[] = [
  { id: "woody", label: "Woody", color: "#8a5a34" },
  { id: "floral", label: "Floral", color: "#c8587a" },
  { id: "fresh", label: "Fresh", color: "#d9c35a" },
  { id: "sweet", label: "Sweet", color: "#d08a3c" },
  { id: "spicy", label: "Spicy", color: "#b8432f" },
  { id: "musk", label: "Musk", color: "#d8cfc2" },
];

export const products: Product[] = [
  {
    id: "harmattan-oud",
    name: "Harmattan Oud",
    family: "woody",
    tagline: "Smoke on a dry desert wind.",
    mood: "Bold",
    description:
      "A dry, smoky oud for cool harmattan evenings: resinous woods warmed by saffron and a trail of incense.",
    strength: 3,
    occasions: ["evening", "special"],
    topNotes: [
      { name: "Saffron", color: "#d9862b" },
      { name: "Black pepper", color: "#3b3330" },
    ],
    heartNotes: [
      { name: "Oud wood", color: "#5a3a22" },
      { name: "Frankincense", color: "#b9a789" },
    ],
    baseNotes: [
      { name: "Smoked cedar", color: "#6b4a33" },
      { name: "Leather", color: "#4a2f22" },
    ],
    sizes: [
      { label: "50ml EDP", ml: 50, type: "edp", price: 45000 },
      { label: "100ml EDP", ml: 100, type: "edp", price: 75000 },
    ],
    images: {
      bottle: bottle("harmattan-oud"),
      alt: "Faceted glass perfume bottle with a gold cap, filled with smoky brown liquid",
    },
    accent: "#8a5a34",
    liquid: "#6b4226",
  },
  {
    id: "lagos-nights",
    name: "Lagos Nights",
    family: "sweet",
    tagline: "Warm amber after the city lights come on.",
    mood: "Warm",
    description:
      "Golden amber and soft vanilla over a hint of tonka. Close to the skin, sweet and easy to love.",
    strength: 2,
    occasions: ["evening", "everyday"],
    topNotes: [
      { name: "Mandarin", color: "#f0a03c" },
      { name: "Pink pepper", color: "#d9707a" },
    ],
    heartNotes: [
      { name: "Amber", color: "#d08a3c" },
      { name: "Orange blossom", color: "#f3e2c0" },
    ],
    baseNotes: [
      { name: "Vanilla", color: "#ecd6a8" },
      { name: "Tonka bean", color: "#7a5230" },
    ],
    sizes: [
      { label: "50ml EDP", ml: 50, type: "edp", price: 38000 },
      { label: "100ml EDP", ml: 100, type: "edp", price: 62000 },
    ],
    images: {
      bottle: bottle("lagos-nights"),
      alt: "Faceted glass perfume bottle with a gold cap, filled with deep amber liquid",
    },
    accent: "#c27a2c",
    liquid: "#c8802f",
  },
  {
    id: "zobo-rose",
    name: "Zobo Rose",
    family: "floral",
    tagline: "Rose petals steeped in hibiscus.",
    mood: "Sweet",
    description:
      "A juicy rose softened by hibiscus and red berries, with a light musk underneath. Romantic, never heavy.",
    strength: 2,
    occasions: ["everyday", "special"],
    topNotes: [
      { name: "Hibiscus", color: "#a3204a" },
      { name: "Red berries", color: "#c2304a" },
    ],
    heartNotes: [
      { name: "Rose", color: "#e07a96" },
      { name: "Peony", color: "#f2a7bb" },
    ],
    baseNotes: [
      { name: "White musk", color: "#eee6dc" },
      { name: "Cashmere wood", color: "#b58e6c" },
    ],
    sizes: [
      { label: "50ml EDP", ml: 50, type: "edp", price: 32000 },
      { label: "100ml EDP", ml: 100, type: "edp", price: 55000 },
    ],
    images: {
      bottle: bottle("zobo-rose"),
      alt: "Faceted glass perfume bottle with a gold cap, filled with rose pink liquid",
    },
    accent: "#c8587a",
    liquid: "#d9668a",
  },
  {
    id: "eko-citrus",
    name: "Eko Citrus",
    family: "fresh",
    tagline: "A bright morning on the lagoon.",
    mood: "Light",
    description:
      "Sparkling lime and grapefruit over green tea and clean vetiver. Fresh enough for the hottest afternoon.",
    strength: 1,
    occasions: ["everyday", "work"],
    topNotes: [
      { name: "Lime", color: "#a8c94a" },
      { name: "Grapefruit", color: "#f08a6a" },
    ],
    heartNotes: [
      { name: "Green tea", color: "#8fae6a" },
      { name: "Neroli", color: "#f5e3b5" },
    ],
    baseNotes: [
      { name: "Vetiver", color: "#6f7a4a" },
      { name: "Clean musk", color: "#e8e2d8" },
    ],
    sizes: [
      { label: "50ml EDP", ml: 50, type: "edp", price: 28000 },
      { label: "100ml EDP", ml: 100, type: "edp", price: 48000 },
      { label: "100ml Body mist", ml: 100, type: "mist", price: 15000 },
    ],
    images: {
      bottle: bottle("eko-citrus"),
      alt: "Faceted glass perfume bottle with a gold cap, filled with pale gold liquid",
    },
    accent: "#d9c35a",
    liquid: "#e6d27a",
  },
  {
    id: "sahara-musk",
    name: "Sahara Musk",
    family: "musk",
    tagline: "Clean skin, warm sand.",
    mood: "Clean",
    description:
      "A soft, rich perfume oil of white musk and sandalwood. Long-lasting and close to the skin: a few drops last all day.",
    strength: 2,
    occasions: ["everyday", "work"],
    topNotes: [
      { name: "Aldehydes", color: "#f4f1ea" },
      { name: "Pear", color: "#d8d58a" },
    ],
    heartNotes: [
      { name: "White musk", color: "#eee6dc" },
      { name: "Iris", color: "#b8a7c9" },
    ],
    baseNotes: [
      { name: "Sandalwood", color: "#c49a6c" },
      { name: "Ambrette", color: "#d9c7a5" },
    ],
    sizes: [{ label: "30ml Perfume oil", ml: 30, type: "oil", price: 22000 }],
    images: {
      bottle: bottle("sahara-musk"),
      alt: "Faceted glass perfume bottle with a gold cap, filled with soft cream liquid",
    },
    accent: "#cdbfa8",
    liquid: "#e5d9c3",
  },
  {
    id: "ankara-spice",
    name: "Ankara Spice",
    family: "spicy",
    tagline: "Bold prints, bolder spice.",
    mood: "Spicy",
    description:
      "Cinnamon and alligator pepper wrapped around a warm heart of clove and dark woods. Confident and colourful.",
    strength: 3,
    occasions: ["evening", "special"],
    topNotes: [
      { name: "Alligator pepper", color: "#9a3b26" },
      { name: "Blood orange", color: "#d8502e" },
    ],
    heartNotes: [
      { name: "Cinnamon", color: "#a5562d" },
      { name: "Clove", color: "#5c3324" },
    ],
    baseNotes: [
      { name: "Patchouli", color: "#4d3b2a" },
      { name: "Benzoin", color: "#b07a3e" },
    ],
    sizes: [
      { label: "50ml EDP", ml: 50, type: "edp", price: 35000 },
      { label: "100ml EDP", ml: 100, type: "edp", price: 58000 },
    ],
    images: {
      bottle: bottle("ankara-spice"),
      alt: "Faceted glass perfume bottle with a gold cap, filled with deep red-orange liquid",
    },
    accent: "#b8432f",
    liquid: "#b5452a",
  },
  {
    id: "calabar-coconut",
    name: "Calabar Coconut",
    family: "fresh",
    tagline: "Sea breeze and sun-warmed coconut.",
    mood: "Summery",
    description:
      "Creamy coconut and frangipani lifted by a salty sea breeze. A holiday in a bottle.",
    strength: 1,
    occasions: ["everyday"],
    topNotes: [
      { name: "Sea salt", color: "#9cc7c9" },
      { name: "Bergamot", color: "#c9d46a" },
    ],
    heartNotes: [
      { name: "Coconut milk", color: "#f5efe3" },
      { name: "Frangipani", color: "#f5d98a" },
    ],
    baseNotes: [
      { name: "Driftwood", color: "#a3907a" },
      { name: "Soft vanilla", color: "#ecd6a8" },
    ],
    sizes: [
      { label: "50ml EDP", ml: 50, type: "edp", price: 26000 },
      { label: "100ml EDP", ml: 100, type: "edp", price: 44000 },
      { label: "100ml Body mist", ml: 100, type: "mist", price: 14000 },
    ],
    images: {
      bottle: bottle("calabar-coconut"),
      alt: "Faceted glass perfume bottle with a gold cap, filled with pale aqua liquid",
    },
    accent: "#5fa8a3",
    liquid: "#9fd3cc",
  },
  {
    id: "midnight-kola",
    name: "Midnight Kola",
    family: "woody",
    tagline: "Dark, bitter, unforgettable.",
    mood: "Intense",
    description:
      "Bitter kola nut and dark leather over black woods and tobacco leaf. Our deepest, longest-lasting scent.",
    strength: 3,
    occasions: ["evening", "special"],
    topNotes: [
      { name: "Kola nut", color: "#8a3f2a" },
      { name: "Cardamom", color: "#7a8a4a" },
    ],
    heartNotes: [
      { name: "Leather", color: "#4a2f22" },
      { name: "Tobacco leaf", color: "#6b4a2a" },
    ],
    baseNotes: [
      { name: "Black woods", color: "#2a211c" },
      { name: "Labdanum", color: "#5a3a22" },
    ],
    sizes: [
      { label: "50ml EDP", ml: 50, type: "edp", price: 48000 },
      { label: "100ml EDP", ml: 100, type: "edp", price: 80000 },
    ],
    images: {
      bottle: bottle("midnight-kola"),
      alt: "Faceted glass perfume bottle with a gold cap, filled with deep green-black liquid",
    },
    accent: "#3f5a3a",
    liquid: "#2e3d2a",
  },
];

export const discoverySet: DiscoverySet = {
  id: "discovery-set",
  name: "Discovery set",
  tagline: "Try five before you choose one.",
  description:
    "Five 5ml decants of our best-loved scents. Wear each for a day and find the one that feels like yours.",
  vialCount: 5,
  vialMl: 5,
  price: 15000,
  includes: ["harmattan-oud", "lagos-nights", "zobo-rose", "eko-citrus", "ankara-spice"],
  images: {
    vial: "/images/bottles/discovery-vial.svg",
    alt: "Small glass sample vial with a gold cap",
  },
};

export const getProduct = (id: string) => products.find((p) => p.id === id);

export const getFamily = (id: Family) => families.find((f) => f.id === id)!;

/** Sample vial image for one scent in the discovery set fan. */
export const vialImage = (id: string) => `/images/bottles/vial-${id}.svg`;

/** How each product type is named on cards and size selectors. */
export const productTypeLabels: Record<ProductType, string> = {
  edp: "Eau de parfum",
  oil: "Perfume oil",
  mist: "Body mist",
};

/** Scent pyramid layer labels, in reveal order (top → heart → base). */
export const noteLayers = [
  { key: "topNotes", label: "Top notes", hint: "The first impression, first 15 minutes" },
  { key: "heartNotes", label: "Heart notes", hint: "The character, after about 30 minutes" },
  { key: "baseNotes", label: "Base notes", hint: "What lingers on skin for hours" },
] as const;

/** Labels for the strength meter (index = strength - 1). */
export const strengthLabels = ["Light", "Moderate", "Intense"] as const;
