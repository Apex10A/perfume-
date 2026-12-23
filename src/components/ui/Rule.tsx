"use client";

import { m } from "framer-motion";

const tones = {
  ink: "bg-ink",
  soft: "bg-rule",
  dark: "bg-muted-on-dark/50",
} as const;

type RuleProps = {
  /** ink = structural rule, soft = list divider, dark = rule on the dark section. */
  tone?: keyof typeof tones;
  /** Seconds to wait before drawing (for staggering several rules). */
  delay?: number;
  className?: string;
};

/**
 * A 1px horizontal rule that draws in from the left when it scrolls into view.
 * Animates scaleX only. With reduced motion, MotionConfig skips the transform
 * animation and the rule simply appears at full width.
 */
export function Rule({ tone = "ink", delay = 0, className = "" }: RuleProps) {
  return (
    <m.div
      aria-hidden="true"
      className={`h-px w-full origin-left ${tones[tone]} ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
