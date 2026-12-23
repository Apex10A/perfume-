"use client";

import { m, type Variants } from "framer-motion";
import type { Note } from "@/types/product";

type Layer = { key: string; label: string; hint: string; notes: Note[] };

type Props = {
  layers: Layer[];
  accent: string;
  headingId: string;
  /** One level below the product name: h2 on the full page, h3 in the drawer. */
  headingLevel?: "h2" | "h3";
};

/** Widths make the stack read as a pyramid: narrow top, wide base. */
const widths = ["78%", "90%", "100%"];

const stack: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.22, delayChildren: 0.15 } },
};

const layer: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.94 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 210, damping: 20 } },
};

/** Top, heart and base notes sliding in one after another with spring easing. */
export function ScentPyramid({ layers, accent, headingId, headingLevel = "h3" }: Props) {
  const Heading = headingLevel;
  return (
    <section aria-labelledby={headingId}>
      <Heading id={headingId} className="eyebrow">
        Scent pyramid
      </Heading>
      <m.ol
        variants={stack}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="mt-4 flex flex-col items-center gap-2"
      >
        {layers.map((l, i) => (
          <m.li
            key={l.key}
            variants={layer}
            className="relative w-full overflow-hidden rounded-2xl border border-line px-4 py-3.5"
            style={{
              maxWidth: widths[i] ?? "100%",
              background: `linear-gradient(135deg, ${accent}${["38", "26", "18"][i] ?? "18"}, transparent 75%), var(--color-ink-raised)`,
            }}
          >
            <div className="flex flex-col gap-0.5 @md:flex-row @md:items-baseline @md:justify-between @md:gap-3">
              <p className="font-display text-xl leading-tight text-cream">{l.label}</p>
              <p className="text-[0.7rem] text-cream-muted @md:text-right">{l.hint}</p>
            </div>
            <ul className="mt-2 flex flex-wrap gap-2">
              {l.notes.map((n) => (
                <li
                  key={n.name}
                  className="inline-flex items-center gap-2 rounded-full bg-ink/60 py-1 pr-3 pl-1.5 text-sm text-cream"
                >
                  <span
                    aria-hidden="true"
                    className="size-4 rounded-full ring-1 ring-white/15"
                    style={{ background: `radial-gradient(circle at 35% 30%, #ffffff55, ${n.color} 60%)` }}
                  />
                  {n.name}
                </li>
              ))}
            </ul>
          </m.li>
        ))}
      </m.ol>
    </section>
  );
}
