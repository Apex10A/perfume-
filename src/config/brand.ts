/**
 * Brand details. Everything a reseller would change lives here:
 * swap these values to re-skin the template for a real shop.
 */
export const brand = {
  name: "Ọsun Fragrance House",
  shortName: "Ọsun",
  tagline: "Scents with a story.",
  description:
    "Hand-blended perfumes, oils and mists from a fictional Nigerian fragrance house.",

  /** International format, digits only, no "+" (used for wa.me links). Placeholder. */
  whatsappNumber: "2348000000000",
  /** How the number is shown on screen. */
  whatsappDisplay: "+234 800 000 0000",
  /** Opening line of every WhatsApp order message. */
  orderGreeting: "Hello! I'd like to order from the website:",

  hours: [
    { days: "Monday – Friday", time: "9:00am – 7:00pm" },
    { days: "Saturday", time: "10:00am – 5:00pm" },
    { days: "Sunday", time: "Orders by WhatsApp only" },
  ],

  delivery: [
    "Same-day delivery within Lagos for orders before 1pm.",
    "Nationwide delivery in 2–4 working days.",
    "Pay on delivery available in Lagos and Abuja.",
  ],

  location: "Lagos, Nigeria",
  currency: "NGN",
  locale: "en-NG",

  footerNote:
    "Demo website. Brand, products and images are fictional and AI-generated.",

  hero: {
    headline: "Scents with a story.",
    subline: "Perfumes, oils and mists blended for warm nights and bright Lagos mornings.",
    cta: "Find your scent",
    secondaryCta: "Shop the collection",
    /** Product ids the hero bottle cycles through as you scroll. */
    sequence: ["harmattan-oud", "lagos-nights", "zobo-rose", "eko-citrus"],
  },

  colors: {
    ink: "#0b0a10",
    inkSoft: "#15131d",
    indigo: "#1f1a4d",
    indigoDeep: "#130f33",
    gold: "#c9973f",
    goldBright: "#e3b964",
    cream: "#f3e9d7",
    creamMuted: "#c9bfae",
  },
} as const;

export type Brand = typeof brand;

/** In-page navigation. Anchors match section ids on the home page. */
/** Main navigation. Root-relative so the links also work from product pages. */
export const nav = [
  { href: "/#collection", label: "Collection" },
  { href: "/#quiz", label: "Find your scent" },
  { href: "/#discovery", label: "Discovery set" },
] as const;
