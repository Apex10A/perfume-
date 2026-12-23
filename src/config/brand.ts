/**
 * Brand details and design tokens. Everything a reseller would change lives
 * here; swap these values to re-skin the template for a real shop.
 */
export const brand = {
  name: "Osun House",
  description: "A fictional Nigerian fragrance house. Eight scents, printed like a magazine.",

  /** International format, digits only, no "+" (used for wa.me links). Placeholder. */
  whatsappNumber: "2348000000000",
  /** How the number is printed on the page. */
  whatsappDisplay: "+234 800 000 0000",
  /** First line of every WhatsApp order message. */
  orderGreeting: "Hello Osun House, I'd like to order:",

  hours: [
    { days: "Mon – Fri", time: "9am – 7pm" },
    { days: "Sat", time: "10am – 5pm" },
    { days: "Sun", time: "WhatsApp only" },
  ],

  footerNote: "Demo website. Brand, products and images are fictional.",

  /** Price formatting: ₦45,000. */
  locale: "en-NG",
  currency: "NGN",

  /** The scent the page opens on (hero, masthead counter, notes). */
  featuredDefault: "lagos-nights",
} as const;

/** Main navigation; anchors match section ids on the page. */
export const nav = [
  { href: "#index", label: "Index" },
  { href: "#notes", label: "Notes" },
  { href: "#quiz", label: "Find your scent" },
  { href: "#discovery", label: "Discovery set" },
] as const;

/** Section copy. */
export const copy = {
  skipLink: "Skip to content",
  masthead: {
    /** Printed as "No. 02 of 08". */
    counterPrefix: "No.",
    counterOf: "of",
    /** Read out to screen readers before the counter. */
    counterLabel: "Featured scent",
  },
  hero: {
    orderLabel: "Order on WhatsApp",
    /** Label before the 01–08 picker under the hero. */
    pickerLabel: "The eight",
    /** Screen-reader name for the picker and its buttons. */
    pickerName: "Choose the featured scent",
    sizeName: "Size",
    /** Announced when the featured scent changes. */
    nowFeaturing: "Now featuring",
  },
  index: {
    title: "The index",
    aside: "Eight scents, each made in small batches. Tap a row to see the bottle.",
    orderLabel: "Order",
    /** Column labels above the rows (desktop only). */
    columns: { number: "No.", name: "Name", family: "Family", notes: "Notes", price: "From" },
    /** Heading for the size list inside an open row. */
    sizesLabel: "Sizes",
  },
  notes: {
    title: "How a scent unfolds",
    /** Line on the right; the featured scent's name follows it. */
    asidePrefix: "Shown for",
    asideHint: "Pick another scent in the index or under the hero.",
    layers: [
      { key: "topNotes", label: "Top", when: "First minutes" },
      { key: "heartNotes", label: "Heart", when: "The first hours" },
      { key: "baseNotes", label: "Base", when: "What stays" },
    ],
  },
  quiz: {
    title: "Find your scent",
    aside: "Three questions, one bottle. Answer in any order.",
    suggestion: "We suggest",
    orderLabel: "Order on WhatsApp",
    alsoTry: "Also try",
    restart: "Start again",
  },
  discovery: {
    orderLabel: "Order the set",
  },
} as const;

/**
 * Design tokens. Mirrored as CSS variables in src/app/globals.css (@theme).
 * No accent colour: colour comes only from the bottle liquids.
 */
export const tokens = {
  paper: "#f5f1e8",
  ink: "#15130f",
  muted: "#4a463c",
  rule: "#c9c2b0",
  dark: "#15130f",
  onDark: "#f5f1e8",
  mutedOnDark: "#b9b2a0",
} as const;
