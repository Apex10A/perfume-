export type Family = "woody" | "floral" | "fresh" | "sweet" | "spicy" | "musk";

export type ProductType = "edp" | "oil" | "mist";

/** 1 = light, 2 = moderate, 3 = intense */
export type Strength = 1 | 2 | 3;

export type Note = {
  name: string;
  /** Colour for the small blob shown next to the note in the scent pyramid. */
  color: string;
};

export type Size = {
  /** Shown on the size selector, e.g. "50ml EDP" */
  label: string;
  ml: number;
  type: ProductType;
  /** Price in naira (whole naira, no kobo). */
  price: number;
};

export type Product = {
  id: string;
  name: string;
  family: Family;
  tagline: string;
  mood: string;
  description: string;
  strength: Strength;
  /** Occasions this scent suits; used by the quiz. */
  occasions: Occasion[];
  topNotes: Note[];
  heartNotes: Note[];
  baseNotes: Note[];
  sizes: Size[];
  images: {
    bottle: string;
    alt: string;
  };
  /** Main accent: card glow, hero background, pyramid accents. */
  accent: string;
  /** Liquid colour used by the placeholder bottle. */
  liquid: string;
};

export type Occasion = "everyday" | "work" | "evening" | "special";

export type DiscoverySet = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  vialCount: number;
  vialMl: number;
  price: number;
  /** Product ids included in the set. */
  includes: string[];
  images: {
    vial: string;
    alt: string;
  };
};

export type FamilyInfo = {
  id: Family;
  label: string;
  color: string;
};
