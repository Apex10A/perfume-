"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Bottle } from "@/components/ui/Bottle";
import { buttonClass } from "@/components/ui/Button";
import { ChatIcon } from "@/components/ui/ChatIcon";
import { buildOrderLink } from "@/lib/whatsapp";
import type { FamilyInfo, Product, ProductType } from "@/types/product";
import { AnimatedPrice } from "./AnimatedPrice";
import { ScentPyramid } from "./ScentPyramid";
import { SizeSelector } from "./SizeSelector";

type Props = {
  product: Product;
  family: FamilyInfo;
  typeLabels: Record<ProductType, string>;
  noteLayers: readonly { key: "topNotes" | "heartNotes" | "baseNotes"; label: string; hint: string }[];
  strengthLabels: readonly string[];
  /** h1 on the full page, h2 inside the drawer. */
  headingLevel?: "h1" | "h2";
  titleId: string;
};

/** Shared product content for the drawer and the full product page. */
export function ProductView({
  product,
  family,
  typeLabels,
  noteLayers,
  strengthLabels,
  headingLevel = "h2",
  titleId,
}: Props) {
  const [sizeIndex, setSizeIndex] = useState(0);
  const size = product.sizes[sizeIndex];
  const Heading = headingLevel;
  const types = [...new Set(product.sizes.map((s) => typeLabels[s.type]))];

  return (
    <div className="@container">
      <div className="grid gap-8 @3xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] @3xl:gap-12">
        {/* Bottle */}
        <div className="relative flex justify-center @3xl:sticky @3xl:top-24 @3xl:self-start">
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 size-56 -translate-1/2 rounded-full opacity-50 blur-3xl"
            style={{ background: product.accent }}
          />
          <motion.div layoutId={`bottle-${product.id}`} className="relative w-36 @md:w-44 @3xl:w-64">
            <motion.div
              animate={{ y: [-6, 6] }}
              transition={{ duration: 3.2, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
            >
              <Bottle
                src={product.images.bottle}
                alt={product.images.alt}
                width={320}
                sizes="(min-width: 768px) 256px, 176px"
                eager
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Details */}
        <div className="flex flex-col gap-6">
          <div>
            <p className="eyebrow flex items-center gap-2">
              <span aria-hidden="true" className="size-2 rounded-full" style={{ background: family.color }} />
              {family.label} · {product.mood}
            </p>
            <Heading id={titleId} className="mt-2 text-display-lg text-cream">
              {product.name}
            </Heading>
            <p className="mt-2 font-display text-xl text-cream-muted italic">{product.tagline}</p>
            <p className="mt-4 leading-relaxed text-cream-muted">{product.description}</p>
          </div>

          <dl className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-cream-muted">Strength</dt>
              <dd className="mt-1.5 flex items-center gap-2 text-cream">
                <span aria-hidden="true" className="flex gap-1">
                  {[1, 2, 3].map((n) => (
                    <span
                      key={n}
                      className={`h-1.5 w-5 rounded-full ${n <= product.strength ? "bg-gold" : "bg-cream/15"}`}
                    />
                  ))}
                </span>
                {strengthLabels[product.strength - 1]}
              </dd>
            </div>
            <div>
              <dt className="text-cream-muted">Available as</dt>
              <dd className="mt-1.5 text-cream">{types.join(", ")}</dd>
            </div>
          </dl>

          <div className="rounded-2xl border border-line bg-ink-soft/70 p-4 @md:p-5">
            <SizeSelector
              name={`size-${product.id}`}
              sizes={product.sizes}
              value={sizeIndex}
              onChange={setSizeIndex}
            />
            <div className="mt-5 flex flex-col gap-4 @md:flex-row @md:items-center @md:justify-between">
              <AnimatedPrice amount={size.price} />
              <a
                href={buildOrderLink(product, size)}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass("gold", "w-full @md:w-auto")}
              >
                <ChatIcon />
                Order on WhatsApp
                <span className="sr-only">: {product.name}, {size.label} (opens WhatsApp)</span>
              </a>
            </div>
          </div>

          <ScentPyramid
            headingId={`${titleId}-pyramid`}
            accent={product.accent}
            layers={noteLayers.map((l) => ({ ...l, notes: product[l.key] }))}
          />
        </div>
      </div>
    </div>
  );
}
