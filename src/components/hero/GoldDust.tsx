import type { CSSProperties } from "react";

const COUNT = 22;

/** Drift variants (full class names so Tailwind generates them). */
const variants = ["animate-dust-a", "animate-dust-b", "animate-dust-c"];

/**
 * Deterministic pseudo-random in [0, 1). Integer-only hashing so every JS
 * engine (server and browsers) produces identical values: no hydration mismatch.
 */
function seeded(i: number, salt: number) {
  let h = Math.imul(i + 1, 0x9e3779b1) ^ Math.imul(salt + 1, 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
  h ^= h >>> 13;
  return ((h >>> 0) % 10000) / 10000;
}

const dots = Array.from({ length: COUNT }, (_, i) => ({
  left: seeded(i, 1) * 100,
  top: 55 + seeded(i, 2) * 50,
  size: 1.5 + seeded(i, 3) * 2.5,
  duration: 14 + seeded(i, 4) * 14,
  delay: -seeded(i, 5) * 28,
  opacity: 0.35 + seeded(i, 7) * 0.5,
}));

/**
 * Slow-rising gold dust. CSS transform/opacity keyframes only, so the
 * compositor runs them with no main-thread work.
 * Half the dots are hidden on phones; all are hidden with reduced motion.
 */
export function GoldDust() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden">
      {dots.map((d, i) => (
        // Wrapper: position and this dot's opacity (static). Inner dot: the animation.
        <span
          key={i}
          className={`absolute ${i % 2 ? "max-md:hidden" : ""}`}
          style={{ left: `${d.left}%`, top: `${d.top}%`, opacity: d.opacity }}
        >
          <span
            className={`block rounded-full bg-gold-bright ${variants[i % variants.length]}`}
            style={
              {
                width: d.size,
                height: d.size,
                boxShadow: `0 0 ${d.size * 3}px rgb(227 185 100 / 0.8)`,
                animationDuration: `${d.duration}s`,
                animationDelay: `${d.delay}s`,
              } as CSSProperties
            }
          />
        </span>
      ))}
    </div>
  );
}
