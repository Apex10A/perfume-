import type { DiscoverySet, Family, FamilyInfo, Product } from "@/types/product";

/**
 * The catalogue. All scents, names and prices are fictional demo data.
 * To load a reseller's stock, replace this array and the bottle images in
 * /public/images/bottles; nothing else needs to change.
 *
 * Bottle images: transparent cut-out WebP once the owner adds them
 * (e.g. /images/bottles/lagos-nights.webp). Until then each product points
 * at a placeholder SVG with the same silhouette and its own liquid colour.
 */

const bottle = (id: string) => `/images/bottles/${id}.svg`;

export const families: FamilyInfo[] = [
  { id: "woody", label: "Woody" },
  { id: "amber", label: "Amber" },
  { id: "floral", label: "Floral" },
  { id: "fresh", label: "Fresh" },
  { id: "musk", label: "Musk" },
  { id: "spicy", label: "Spicy" },
  { id: "tropical", label: "Tropical" },
  { id: "dark", label: "Dark" },
];

export const products: Product[] = [
  {
    id: "harmattan-oud",
    number: "01",
    name: "Harmattan Oud",
    family: "woody",
    notes: "Pepper, smoked oud, amber",
    description:
      "Dry wind, warm smoke. Black pepper opens onto a smoked oud heart that settles into soft amber by evening.",
    topNotes: [{ name: "Pepper", description: "Bright, dry and a little sharp." }],
    heartNotes: [{ name: "Smoked oud", description: "Resinous wood over a slow fire." }],
    baseNotes: [{ name: "Amber", description: "Warm, golden and close to the skin." }],
    mood: "Bold",
    strength: 3,
    occasions: ["evening", "special"],
    sizes: [
      { label: "50ml", ml: 50, type: "edp", price: 45000 },
      { label: "100ml", ml: 100, type: "edp", price: 75000 },
    ],
    image: { src: bottle("harmattan-oud"), alt: "Glass perfume bottle filled with burnt-orange liquid" },
    liquid: "#e8892b",
  },
  {
    id: "lagos-nights",
    number: "02",
    name: "Lagos Nights",
    family: "amber",
    notes: "Bergamot, cacao, vanilla",
    description:
      "The city after dark. A flash of bergamot, then cacao and soft vanilla that stay warm long after the lights come on.",
    topNotes: [{ name: "Bergamot", description: "A bright citrus flash, gone in minutes." }],
    heartNotes: [{ name: "Cacao", description: "Dark, dry and gently bitter." }],
    baseNotes: [{ name: "Vanilla", description: "Soft and warm, the part that stays." }],
    mood: "Warm",
    strength: 2,
    occasions: ["evening", "everyday"],
    sizes: [
      { label: "50ml", ml: 50, type: "edp", price: 38000 },
      { label: "100ml", ml: 100, type: "edp", price: 62000 },
    ],
    image: { src: bottle("lagos-nights"), alt: "Glass perfume bottle filled with golden amber liquid" },
    liquid: "#d4a24a",
  },
  {
    id: "zobo-rose",
    number: "03",
    name: "Zobo Rose",
    family: "floral",
    notes: "Hibiscus, rose, musk",
    description:
      "Rose petals steeped like zobo. Tart hibiscus, a full rose heart and a clean musk that keeps it light.",
    topNotes: [{ name: "Hibiscus", description: "Tart, red and juicy." }],
    heartNotes: [{ name: "Rose", description: "Full petals, fresh rather than powdery." }],
    baseNotes: [{ name: "Musk", description: "Clean skin, soft and quiet." }],
    mood: "Romantic",
    strength: 2,
    occasions: ["everyday", "special"],
    sizes: [
      { label: "50ml", ml: 50, type: "edp", price: 32000 },
      { label: "100ml", ml: 100, type: "edp", price: 55000 },
    ],
    image: { src: bottle("zobo-rose"), alt: "Glass perfume bottle filled with deep rose-pink liquid" },
    liquid: "#c8546f",
  },
  {
    id: "eko-citrus",
    number: "04",
    name: "Eko Citrus",
    family: "fresh",
    notes: "Lemon peel, mandarin, ginger",
    description:
      "A bright morning on the lagoon. Lemon peel and mandarin with a clean snap of ginger. Easy in the heat.",
    topNotes: [{ name: "Lemon peel", description: "Zesty and sparkling." }],
    heartNotes: [{ name: "Mandarin", description: "Sweet, round citrus." }],
    baseNotes: [{ name: "Ginger", description: "A clean, warm snap underneath." }],
    mood: "Light",
    strength: 1,
    occasions: ["everyday", "work"],
    sizes: [
      { label: "50ml", ml: 50, type: "edp", price: 28000 },
      { label: "100ml", ml: 100, type: "edp", price: 48000 },
    ],
    image: { src: bottle("eko-citrus"), alt: "Glass perfume bottle filled with fresh green liquid" },
    liquid: "#8fbf5a",
  },
  {
    id: "sahara-musk",
    number: "05",
    name: "Sahara Musk",
    family: "musk",
    notes: "Soft musk, cedar, linen",
    description:
      "A rich perfume oil that wears like clean linen in the sun. Soft musk over pale cedar. A few drops last all day.",
    topNotes: [{ name: "Linen", description: "Fresh laundry, sun-dried." }],
    heartNotes: [{ name: "Soft musk", description: "Warm skin, barely there." }],
    baseNotes: [{ name: "Cedar", description: "Pale, dry wood." }],
    mood: "Clean",
    strength: 1,
    occasions: ["everyday", "work"],
    sizes: [{ label: "30ml oil", ml: 30, type: "oil", price: 22000 }],
    image: { src: bottle("sahara-musk"), alt: "Glass perfume bottle filled with soft sand-coloured oil" },
    liquid: "#c9b8a6",
  },
  {
    id: "ankara-spice",
    number: "06",
    name: "Ankara Spice",
    family: "spicy",
    notes: "Cinnamon, pepper, tonka",
    description:
      "Bold prints, bolder spice. Cinnamon and pepper wrapped around a warm, almost sweet tonka base.",
    topNotes: [{ name: "Pepper", description: "Hot and lively." }],
    heartNotes: [{ name: "Cinnamon", description: "Sweet bark, warm and rich." }],
    baseNotes: [{ name: "Tonka", description: "Almond, hay and a little caramel." }],
    mood: "Spicy",
    strength: 3,
    occasions: ["evening", "special"],
    sizes: [
      { label: "50ml", ml: 50, type: "edp", price: 35000 },
      { label: "100ml", ml: 100, type: "edp", price: 58000 },
    ],
    image: { src: bottle("ankara-spice"), alt: "Glass perfume bottle filled with terracotta-coloured liquid" },
    liquid: "#d9825b",
  },
  {
    id: "calabar-coconut",
    number: "07",
    name: "Calabar Coconut",
    family: "tropical",
    notes: "Coconut, frangipani, sand",
    description:
      "Sea breeze and sun-warmed coconut. Creamy frangipani and a dry, salty-sand finish. A holiday in a bottle.",
    topNotes: [{ name: "Coconut", description: "Creamy and sun-warmed." }],
    heartNotes: [{ name: "Frangipani", description: "Lush, tropical white flowers." }],
    baseNotes: [{ name: "Sand", description: "Dry, mineral and faintly salty." }],
    mood: "Summery",
    strength: 1,
    occasions: ["everyday"],
    sizes: [
      { label: "50ml", ml: 50, type: "edp", price: 26000 },
      { label: "100ml", ml: 100, type: "edp", price: 44000 },
    ],
    image: { src: bottle("calabar-coconut"), alt: "Glass perfume bottle filled with sea-green liquid" },
    liquid: "#6fb7b0",
  },
  {
    id: "midnight-kola",
    number: "08",
    name: "Midnight Kola",
    family: "dark",
    notes: "Kola nut, leather, smoke",
    description:
      "Dark, bitter, unforgettable. Bitter kola nut, worn leather and a thread of smoke. Our deepest scent.",
    topNotes: [{ name: "Kola nut", description: "Bitter, dry and a little green." }],
    heartNotes: [{ name: "Leather", description: "Worn, soft and dark." }],
    baseNotes: [{ name: "Smoke", description: "A thin thread that lingers." }],
    mood: "Intense",
    strength: 3,
    occasions: ["evening"],
    sizes: [
      { label: "50ml", ml: 50, type: "edp", price: 48000 },
      { label: "100ml", ml: 100, type: "edp", price: 80000 },
    ],
    image: { src: bottle("midnight-kola"), alt: "Glass perfume bottle filled with violet liquid" },
    liquid: "#8e7cc3",
  },
];

export const discoverySet: DiscoverySet = {
  name: "Discovery set",
  heading: "Not sure yet? Try five.",
  copy: "Five 5ml vials of our best-loved scents. Wear one a day and find the one that feels like yours.",
  vialCount: 5,
  vialMl: 5,
  price: 15000,
  includes: ["harmattan-oud", "lagos-nights", "zobo-rose", "eko-citrus", "calabar-coconut"],
};

export const getProduct = (id: string) => products.find((p) => p.id === id);

export const familyLabel = (id: Family) => families.find((f) => f.id === id)?.label ?? id;

/** Lowest price across a product's sizes. */
export const fromPrice = (p: Product) => Math.min(...p.sizes.map((s) => s.price));
