"use client";

import { m, useScroll } from "framer-motion";

/** 2px ink line at the very top that fills as the page scrolls. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <m.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-ink"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
