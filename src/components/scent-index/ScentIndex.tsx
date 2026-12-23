"use client";

import { useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useState } from "react";
import { copy } from "@/config/brand";
import { products } from "@/config/products";
import { useFeatured } from "@/components/featured/FeaturedProvider";
import { Rule } from "@/components/ui/Rule";
import type { Product } from "@/types/product";
import { IndexCursor } from "./IndexCursor";
import { IndexRow, indexColumns } from "./IndexRow";

/**
 * "The index": eight rows. Opening a row also makes it the featured scent
 * (masthead counter, hero and the Notes section follow).
 */
export function ScentIndex() {
  const { setFeatured } = useFeatured();
  const reduced = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(null);
  const [hovered, setHovered] = useState<Product | null>(null);

  // Cursor position, smoothed by a spring so the bottle lags behind.
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spring = { stiffness: 170, damping: 22, mass: 0.6 };
  const x = useSpring(mouseX, spring);
  const y = useSpring(mouseY, spring);

  function toggle(p: Product) {
    const next = openId === p.id ? null : p.id;
    setOpenId(next);
    setHovered(null);
    if (next) setFeatured(next);
  }

  return (
    <section id="index" aria-labelledby="index-title" className="shell py-14 md:py-24">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <h2 id="index-title" className="font-display text-section">
          {copy.index.title}
        </h2>
        <p className="max-w-xs text-muted">{copy.index.aside}</p>
      </div>

      <div aria-hidden="true" className={`label mt-10 hidden pb-3 text-muted md:mt-14 md:grid ${indexColumns} md:pr-20`}>
        <span>{copy.index.columns.number}</span>
        <span>{copy.index.columns.name}</span>
        <span>{copy.index.columns.family}</span>
        <span>{copy.index.columns.notes}</span>
        <span className="text-right">{copy.index.columns.price}</span>
      </div>
      <Rule className="mt-8 md:mt-0" />

      <ul
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          // First move after entering: jump there instead of springing in from far away.
          if (!hovered) {
            x.jump(e.clientX);
            y.jump(e.clientY);
          }
          mouseX.set(e.clientX);
          mouseY.set(e.clientY);
        }}
      >
        {products.map((p, i) => (
          <IndexRow
            key={p.id}
            product={p}
            index={i}
            open={openId === p.id}
            onToggle={() => toggle(p)}
            onHover={setHovered}
          />
        ))}
      </ul>

      {/* Always rendered (server and client match); empty under reduced motion. */}
      <IndexCursor product={reduced ? null : hovered} x={x} y={y} />
    </section>
  );
}
