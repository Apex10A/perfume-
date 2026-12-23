import { quizWeights as W } from "@/config/quiz";
import type { Family, Occasion, Product, Strength } from "@/types/product";

export type QuizAnswers = {
  occasion: Occasion;
  mood: Family[];
  strength: Strength;
};

export function scoreProduct(p: Product, a: QuizAnswers) {
  let score = 0;
  if (p.occasions.includes(a.occasion)) score += W.occasion;
  const familyRank = a.mood.indexOf(p.family);
  if (familyRank >= 0) score += W.family - W.familyOrderPenalty * familyRank;
  score += W.strength - W.strengthPenalty * Math.abs(p.strength - a.strength);
  return score;
}

/** Small stable hash of the answers, used to spread ties across equally good scents. */
function answersHash(a: QuizAnswers) {
  const key = `${a.occasion}|${a.mood.join(",")}|${a.strength}`;
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (Math.imul(h, 31) + key.charCodeAt(i)) | 0;
  return h >>> 0;
}

/**
 * Best match plus a runner-up. When several scents tie for first place,
 * the answers pick one of them, so every tied scent gets recommended for
 * some combination; the same answers always give the same result.
 */
export function recommend(products: Product[], answers: QuizAnswers) {
  const ranked = products
    .map((p, i) => ({ p, i, score: scoreProduct(p, answers) }))
    .sort((a, b) => b.score - a.score || a.i - b.i);
  const top = ranked.filter((r) => r.score === ranked[0].score);
  const best = top[answersHash(answers) % top.length].p;
  const alternative = ranked.find((r) => r.p !== best)?.p;
  return { best, alternative };
}
