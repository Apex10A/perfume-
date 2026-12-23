import type { CSSProperties } from "react";
import type { Product } from "@/types/product";

/** "Lagos Nights" → ["Lagos", "nights"]; the second line is set in italic. */
function titleLines(name: string): [string, string] {
  const [first, ...rest] = name.split(" ");
  return [first, rest.join(" ").toLowerCase()];
}

/**
 * The two-line hero title. Each line rises from behind a mask (overflow
 * hidden), one after the other. Plain CSS, so it plays before hydration;
 * re-keyed by product id, so it replays when the featured scent changes.
 * On desktop the title shares the row with the bottle, so long names
 * ("Harmattan") are scaled down to fit; phones and tablets have room.
 */
export function HeroTitle({ product }: { product: Product }) {
  const lines = titleLines(product.name);
  const longest = Math.max(...lines.map((l) => l.length));
  const fit = Math.min(1, 7 / longest);

  return (
    <h1
      className="font-display text-hero lg:text-[calc(var(--text-hero)*var(--fit))]"
      style={{ "--fit": fit.toFixed(3) } as CSSProperties}
    >
      {lines.map((line, i) => (
        // pb/-mb keep descenders (g, y) inside the mask without changing line spacing.
        <span key={i} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
          <span
            className={`block animate-rise ${i === 1 ? "italic" : ""}`}
            style={{ animationDelay: `${0.15 + i * 0.14}s` }}
          >
            {line}
          </span>
        </span>
      ))}
    </h1>
  );
}
