"use client";

import { AnimatePresence, m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { RefObject } from "react";
import { Bottle } from "@/components/ui/Bottle";
import type { Product } from "@/types/product";

type HeroBottleProps = {
  product: Product;
  /** The hero section; its scroll position drives the rotation. */
  sectionRef: RefObject<HTMLElement | null>;
};

/**
 * Three separate layers so the transforms never fight:
 * 1. rotation tied to scroll (Framer, inline transform)
 * 2. idle float (CSS keyframes)
 * 3. cross-fade between bottles when the featured scent changes
 */
export function HeroBottle({ product, sectionRef }: HeroBottleProps) {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  // Offsets stay inside 0–1: Framer hands this to the browser's scroll timeline.
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 9]);

  return (
    <m.div className="origin-bottom" style={{ rotate: reduced ? 0 : rotate }}>
      <div className="animate-float">
        <div className="relative aspect-[2/3]">
          <AnimatePresence initial={false}>
            <m.div
              key={product.id}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
            >
              <Bottle
                product={product}
                eager
                sizes="(min-width: 1024px) 24vw, (min-width: 768px) 34vw, 44vw"
              />
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </m.div>
  );
}
