"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import type { PointerEvent } from "react";
import { Bottle } from "@/components/ui/Bottle";
import { ChatIcon } from "@/components/ui/ChatIcon";
import { formatPrice } from "@/lib/format";
import { buildOrderLink } from "@/lib/whatsapp";
import type { Product } from "@/types/product";

type Props = {
  product: Product;
  familyLabel: string;
  familyColor: string;
  typeLabels: string[];
  fromPrice: number;
  dimmed?: boolean;
};

/** How far (px) the card leans toward the cursor, and how much it tilts (deg). */
const PULL = 10;
const TILT = 5;
const spring = { stiffness: 220, damping: 20, mass: 0.5 };

export function ProductCard({ product, familyLabel, familyColor, typeLabels, fromPrice, dimmed }: Props) {
  const reduce = useReducedMotion();

  // Pointer position relative to card centre, -0.5 … 0.5.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(useTransform(px, [-0.5, 0.5], [-PULL, PULL]), spring);
  const y = useSpring(useTransform(py, [-0.5, 0.5], [-PULL, PULL]), spring);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-TILT, TILT]), spring);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [TILT, -TILT]), spring);

  // Magnetic follow: desktop mouse only, never on touch or with reduced motion.
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  const quickSize = product.sizes[0];

  return (
    <motion.div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={reduce ? { x: 0, y: 0, rotateX: 0, rotateY: 0 } : { x, y, rotateX, rotateY, transformPerspective: 900 }}
      className={`group relative isolate h-full transition-opacity duration-300 ${dimmed ? "opacity-35" : "opacity-100"}`}
    >
      {/* Scent-coloured glow behind the card */}
      <div
        aria-hidden="true"
        className="absolute -inset-3 -z-10 rounded-[2rem] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-60"
        style={{ background: product.accent }}
      />

      <article
        className="relative flex h-full flex-col rounded-2xl border border-line bg-ink-soft/90 p-4 transition-[transform,border-color] duration-500 ease-out-soft group-hover:-translate-y-1.5 md:p-5"
        style={{ boxShadow: `0 24px 60px -44px ${product.accent}` }}
      >
        <div className="relative mx-auto w-24 sm:w-28 md:w-32">
          <div className="transition-transform duration-500 ease-out-soft group-hover:-translate-y-2 group-hover:scale-[1.04]">
            {/* Shared with the product drawer: the bottle flies from card to drawer. */}
            <motion.div layoutId={`bottle-${product.id}`}>
              {/* Float lives on an inner element: a CSS transform animation would override Framer's inline transform. */}
              <div className="group-hover:animate-float">
                <Bottle
                  src={product.images.bottle}
                  alt={product.images.alt}
                  width={160}
                  sizes="(min-width: 768px) 128px, 112px"
                />
              </div>
            </motion.div>
          </div>
          <div
            aria-hidden="true"
            className="mx-auto -mt-1 h-2 w-3/4 rounded-[50%] bg-black/50 blur-sm transition-transform duration-500 group-hover:scale-x-75"
          />
        </div>

        <p className="eyebrow mt-4 flex items-center gap-1.5 text-[0.65rem]">
          <span aria-hidden="true" className="size-1.5 rounded-full" style={{ background: familyColor }} />
          {familyLabel}
        </p>
        <h3 className="mt-1 text-2xl leading-tight text-cream">
          {/* Stretched link: the whole card opens the product; Order stays separately clickable. */}
          <Link
            href={`/scent/${product.id}`}
            scroll={false}
            className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-gold-bright"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-cream-muted max-sm:hidden">{product.tagline}</p>
        <p className="mt-2 text-xs text-cream-muted/80">{typeLabels.join(" · ")}</p>

        <div className="mt-auto flex flex-col gap-3 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-cream">
            <span className="text-cream-muted">from </span>
            {formatPrice(fromPrice)}
          </p>
          <a
            href={buildOrderLink(product, quickSize)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${product.name}, ${quickSize.label}, on WhatsApp`}
            className="relative z-10 inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-gold/50 px-4 text-sm text-gold-bright transition-colors hover:bg-gold hover:text-ink"
          >
            <ChatIcon className="size-4" />
            Order
          </a>
        </div>
      </article>
    </motion.div>
  );
}
