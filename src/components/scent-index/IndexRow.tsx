"use client";

import { m } from "framer-motion";
import { copy } from "@/config/brand";
import { familyLabel, fromPrice } from "@/config/products";
import { Bottle } from "@/components/ui/Bottle";
import { Rule } from "@/components/ui/Rule";
import { formatPrice } from "@/lib/format";
import { buildOrderLink } from "@/lib/whatsapp";
import type { Product } from "@/types/product";

/** Shared column template so the header row and every row line up (desktop). */
export const indexColumns =
  "md:grid md:grid-cols-[3.5rem_minmax(0,1.7fr)_minmax(0,0.7fr)_minmax(0,1.5fr)_6.5rem] md:items-baseline md:gap-x-6";

type IndexRowProps = {
  product: Product;
  index: number;
  open: boolean;
  onToggle: () => void;
  onHover: (p: Product | null) => void;
};

/**
 * One index row: a button that opens the row (bottle, description, every
 * size with its own order link) plus a quick Order link for the smallest size.
 * Hover (mouse only): the name shifts right and its underline draws in.
 */
export function IndexRow({ product, index, open, onToggle, onHover }: IndexRowProps) {
  const panelId = `index-panel-${product.id}`;
  const firstSize = product.sizes[0];

  return (
    <m.li
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      transition={{ duration: 0.7, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="group flex items-center gap-4"
        onPointerEnter={(e) => e.pointerType === "mouse" && onHover(open ? null : product)}
        onPointerLeave={() => onHover(null)}
      >
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className={`min-w-0 flex-1 py-5 text-left md:py-6 ${indexColumns}`}
        >
          <span className="label tabular-nums text-muted">{product.number}</span>

          <span className="mt-1 block md:mt-0">
            <span
              className={`relative inline-block font-display text-item transition-[translate] duration-500 ease-(--ease-editorial) group-hover:translate-x-2 ${
                open ? "translate-x-2" : ""
              }`}
            >
              {product.name}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-ink transition-transform duration-500 ease-(--ease-editorial) group-hover:scale-x-100 ${
                  open ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </span>
          </span>

          {/* Phones: family · notes on one line under the name. */}
          <span className="mt-1.5 block text-sm text-muted md:mt-0 md:contents">
            <span className="md:label">{familyLabel(product.family)}</span>
            <span className="md:hidden"> · </span>
            <span className="md:text-sm">{product.notes}</span>
          </span>

          <span className="mt-1.5 block tabular-nums md:mt-0 md:text-right">
            {formatPrice(fromPrice(product))}
          </span>
        </button>

        <a
          href={buildOrderLink(product, firstSize)}
          target="_blank"
          rel="noopener noreferrer"
          className="link-ink shrink-0 py-3 font-medium md:w-16 md:text-right"
        >
          {copy.index.orderLabel}
          <span className="sr-only">
            : {product.name}, {firstSize.label}, {formatPrice(firstSize.price)} (opens WhatsApp)
          </span>
        </a>
      </div>

      {/* Open panel. Grid rows 0fr → 1fr animates to the content's real height. */}
      <div
        id={panelId}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-(--ease-editorial) ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          {/*
            Phones: bottle | description + sizes.
            Desktop: starts under the name column (number column + gap = 5rem):
            bottle | description | sizes, with each Order under the row's Order.
          */}
          <div className="grid grid-cols-[7rem_minmax(0,1fr)] gap-x-5 pb-8 md:flex md:gap-x-10 md:pb-10 md:pl-20">
            <div className="w-28 md:w-36 md:shrink-0">
              {open && <Bottle product={product} sizes="(min-width: 768px) 144px, 112px" />}
            </div>

            <div className="md:contents">
              <p className="text-muted md:mt-2 md:max-w-sm md:flex-1">{product.description}</p>

              <div className="mt-4 md:mt-2 md:ml-auto md:w-80 md:shrink-0">
                <p className="label text-muted">{copy.index.sizesLabel}</p>
                <ul className="mt-1">
                  {product.sizes.map((s) => (
                    <li key={s.label} className="flex items-baseline justify-between gap-4 py-1.5">
                      <span>
                        <span className="label">{s.label}</span>{" "}
                        <span className="tabular-nums">{formatPrice(s.price)}</span>
                      </span>
                      <a
                        href={buildOrderLink(product, s)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-ink py-1.5 font-medium"
                      >
                        {copy.index.orderLabel}
                        <span className="sr-only">
                          : {product.name}, {s.label} (opens WhatsApp)
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Rule tone="soft" />
    </m.li>
  );
}
