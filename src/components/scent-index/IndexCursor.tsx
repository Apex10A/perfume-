"use client";

import { AnimatePresence, m, type MotionValue } from "framer-motion";
import { Bottle } from "@/components/ui/Bottle";
import type { Product } from "@/types/product";

type IndexCursorProps = {
  /** The row under the mouse, or null when the bottle should hide. */
  product: Product | null;
  x: MotionValue<number>;
  y: MotionValue<number>;
};

/**
 * The bottle that trails the mouse over the index (desktop only).
 * Position comes from spring-smoothed motion values, so it lags behind the
 * cursor. Decorative: the same bottle is in each row's open panel.
 */
export function IndexCursor({ product, x, y }: IndexCursorProps) {
  return (
    <m.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-20 -mt-36 ml-8 w-36"
      style={{ x, y }}
    >
      <AnimatePresence>
        {product && (
          <m.div
            key={product.id}
            className="absolute inset-x-0 top-0"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <Bottle product={{ image: { ...product.image, alt: "" } }} sizes="144px" />
          </m.div>
        )}
      </AnimatePresence>
    </m.div>
  );
}
