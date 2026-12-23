"use client";

import { AnimatePresence, m } from "framer-motion";
import { formatPrice } from "@/lib/format";

/** Price that rolls up when it changes. Announced politely to screen readers. */
export function AnimatedPrice({ amount }: { amount: number }) {
  return (
    <p aria-live="polite" aria-atomic="true" className="relative flex h-12 items-center overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <m.span
          key={amount}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
          className="inline-block font-display text-4xl text-gold-bright"
        >
          {formatPrice(amount)}
        </m.span>
      </AnimatePresence>
    </p>
  );
}
