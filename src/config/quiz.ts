import type { Family, Occasion, Strength } from "@/types/product";

/**
 * Find-your-scent quiz: three numbered question rows, options as plain text.
 * Each answer feeds the scoring in src/lib/recommend.ts. Edit labels freely;
 * keep values in step with products.ts (occasions, families, strength 1–3).
 */

export type QuizOption<V> = { id: string; label: string; value: V };

export type QuizQuestion<V> = {
  id: "occasion" | "mood" | "strength";
  number: string;
  prompt: string;
  options: QuizOption<V>[];
};

export const occasionQuestion: QuizQuestion<Occasion> = {
  id: "occasion",
  number: "01",
  prompt: "Where are you wearing it?",
  options: [
    { id: "everyday", label: "Every day", value: "everyday" },
    { id: "work", label: "To work", value: "work" },
    { id: "evening", label: "An evening out", value: "evening" },
    { id: "special", label: "A big occasion", value: "special" },
  ],
};

export const moodQuestion: QuizQuestion<Family[]> = {
  id: "mood",
  number: "02",
  prompt: "How should it feel?",
  options: [
    { id: "bright", label: "Fresh and bright", value: ["fresh", "tropical"] },
    { id: "soft", label: "Soft and clean", value: ["musk", "floral"] },
    { id: "warm", label: "Warm and sweet", value: ["amber", "spicy"] },
    { id: "deep", label: "Deep and smoky", value: ["woody", "dark"] },
  ],
};

export const strengthQuestion: QuizQuestion<Strength> = {
  id: "strength",
  number: "03",
  prompt: "How strong?",
  options: [
    { id: "light", label: "Close to the skin", value: 1 },
    { id: "moderate", label: "Noticed nearby", value: 2 },
    { id: "intense", label: "Fills the room", value: 3 },
  ],
};

export const quizQuestions = [occasionQuestion, moodQuestion, strengthQuestion] as const;

/** Points used by recommend(). Raise a weight to make that answer matter more. */
export const quizWeights = {
  occasion: 3,
  /** Points when a scent's family matches the chosen mood. */
  family: 7,
  /**
   * Points taken off for a mood's second family. 0 = both families equal,
   * which suits one family per scent (otherwise the second never wins).
   */
  familyOrderPenalty: 0,
  /** Max strength points; each step of difference costs strengthPenalty. */
  strength: 3,
  strengthPenalty: 1.5,
} as const;
