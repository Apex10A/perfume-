export type Family = "woody" | "amber" | "floral" | "fresh" | "musk" | "spicy" | "tropical" | "dark";

export type ProductType = "edp" | "oil" | "mist";

/** 1 = light, 2 = moderate, 3 = intense */
export type Strength = 1 | 2 | 3;

export type Occasion = "everyday" | "work" | "evening" | "special";

export type Note = {
  /** Shown in serif in the Notes section, e.g. "Bergamot". */
  name: string;
  /** One line describing how it smells. */
  description: string;
};

export type Size = {
  /** Shown in order links and messages, e.g. "50ml" or "30ml oil". */
  label: string;
  ml: number;
  type: ProductType;
  /** Price in whole naira. */
  price: number;
};

export type Product = {
  id: string;
  /** Index number as printed, e.g. "01". */
  number: string;
  name: string;
  family: Family;
  /** Short notes line for the index, e.g. "Pepper, smoked oud, amber". */
  notes: string;
  /** Two or three sentences for the hero description column. */
  description: string;
  topNotes: Note[];
  heartNotes: Note[];
  baseNotes: Note[];
  mood: string;
  /** Used by the quiz only. */
  strength: Strength;
  occasions: Occasion[];
  sizes: Size[];
  image: {
    /** Transparent cut-out WebP when available; SVG placeholder until then. */
    src: string;
    alt: string;
  };
  /** Liquid colour: the only colour in the UI. */
  liquid: string;
};

export type FamilyInfo = {
  id: Family;
  label: string;
};

export type DiscoverySet = {
  name: string;
  heading: string;
  copy: string;
  vialCount: number;
  vialMl: number;
  price: number;
  /** Product ids whose liquids colour the five vials. */
  includes: string[];
};
