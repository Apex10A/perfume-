import type { Family, Occasion, Strength } from "@/types/product";

/**
 * Find-your-scent quiz. Three questions; each answer feeds the scoring in
 * src/lib/recommend.ts. Edit labels freely; keep the ids in step with
 * products.ts (occasions, families, strength 1–3).
 */

export type QuizOption<V> = {
  id: string;
  label: string;
  description: string;
  /** Swatch colour on the answer card. */
  color: string;
  value: V;
};

export type QuizQuestion<V> = {
  id: "occasion" | "mood" | "strength";
  prompt: string;
  options: QuizOption<V>[];
};

export const occasionQuestion: QuizQuestion<Occasion> = {
  id: "occasion",
  prompt: "Where are you wearing it?",
  options: [
    { id: "everyday", label: "Everyday", description: "Errands, campus, weekends", color: "#d9c35a", value: "everyday" },
    { id: "work", label: "Work", description: "Office-safe and polished", color: "#9cc7c9", value: "work" },
    { id: "evening", label: "Evening out", description: "Dinner, owambe, date night", color: "#c27a2c", value: "evening" },
    { id: "special", label: "Special occasion", description: "Weddings and big moments", color: "#c8587a", value: "special" },
  ],
};

export const moodQuestion: QuizQuestion<Family[]> = {
  id: "mood",
  prompt: "How do you want to feel?",
  options: [
    { id: "fresh", label: "Fresh & clean", description: "Citrus, sea air, soft musk", color: "#e6d27a", value: ["fresh", "musk"] },
    { id: "romantic", label: "Soft & romantic", description: "Petals, berries, skin", color: "#d9668a", value: ["floral", "musk"] },
    { id: "warm", label: "Warm & spiced", description: "Amber, vanilla, cinnamon", color: "#c8802f", value: ["sweet", "spicy"] },
    { id: "bold", label: "Dark & smoky", description: "Oud, leather, dark woods", color: "#6b4226", value: ["woody"] },
  ],
};

export const strengthQuestion: QuizQuestion<Strength> = {
  id: "strength",
  prompt: "How strong should it be?",
  options: [
    { id: "light", label: "Light", description: "Close to the skin", color: "#e8e2d8", value: 1 },
    { id: "moderate", label: "Moderate", description: "Noticed when people lean in", color: "#c9973f", value: 2 },
    { id: "intense", label: "Intense", description: "Fills the room, lasts all night", color: "#8a5a34", value: 3 },
  ],
};

export const quiz = {
  eyebrow: "Find your scent",
  title: "Three questions. One bottle.",
  intro: "Tell us where you're going and how you want to feel, and we'll pick the scent for you.",
  resultEyebrow: "Your scent",
  alsoTry: "Also try",
  restart: "Start again",
  seeDetails: "See notes & sizes",
} as const;

/** Points used by recommend(). Raise a weight to make that answer matter more. */
export const quizWeights = {
  occasion: 3,
  /** Points for the mood's first family; its second family gets one less. */
  family: 7,
  /** Max strength points; each step of difference costs strengthPenalty. */
  strength: 3,
  strengthPenalty: 1.5,
} as const;
