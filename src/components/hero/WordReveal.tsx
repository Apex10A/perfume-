import type { CSSProperties } from "react";

type Props = {
  text: string;
  /** Seconds before the first word starts. */
  delay?: number;
  /** Seconds between words. */
  stagger?: number;
};

/**
 * Word-by-word reveal done in CSS, so it plays before hydration and does not
 * delay Largest Contentful Paint. Reduced motion: the global rule in
 * globals.css shortens the animation to nothing, so the text simply appears.
 */
export function WordReveal({ text, delay = 0.15, stagger = 0.09 }: Props) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <span
            className="inline-block animate-word-rise"
            style={{ animationDelay: `${delay + i * stagger}s` } as CSSProperties}
          >
            {word}
          </span>
          {i < words.length - 1 && "\u00A0"}
        </span>
      ))}
    </>
  );
}
