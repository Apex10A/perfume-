"use client";

import { useState } from "react";
import { copy } from "@/config/brand";
import { familyLabel } from "@/config/products";
import { formatPrice } from "@/lib/format";
import { buildOrderLink } from "@/lib/whatsapp";
import type { Product } from "@/types/product";

/**
 * Description column: number and family, description, sizes with prices,
 * and the order link. Re-keyed per product, so the size resets and the
 * column fades in again when the featured scent changes.
 */
export function HeroDetails({ product }: { product: Product }) {
  const [sizeIndex, setSizeIndex] = useState(0);
  const size = product.sizes[sizeIndex];

  return (
    <div className="animate-fade-in" style={{ animationDelay: "0.35s" }}>
      <p className="label text-muted">
        {product.number} · {familyLabel(product.family)}
      </p>
      <p className="mt-4 text-muted">{product.description}</p>

      {product.sizes.length > 1 ? (
        <div role="group" aria-label={copy.hero.sizeName} className="mt-6 flex flex-wrap gap-x-5 gap-y-1">
          {product.sizes.map((s, i) => {
            const selected = i === sizeIndex;
            return (
              <button
                key={s.label}
                type="button"
                aria-pressed={selected}
                onClick={() => setSizeIndex(i)}
                className={`group relative py-2 text-left transition-opacity duration-200 ${
                  selected ? "" : "text-muted hover:opacity-60"
                }`}
              >
                <span className="label">{s.label}</span>{" "}
                <span className="tabular-nums">{formatPrice(s.price)}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-1 h-px origin-left bg-ink transition-transform duration-300 ease-(--ease-editorial) ${
                    selected ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>
      ) : (
        <p className="mt-6 py-2">
          <span className="label">{size.label}</span>{" "}
          <span className="tabular-nums">{formatPrice(size.price)}</span>
        </p>
      )}

      <a
        href={buildOrderLink(product, size)}
        target="_blank"
        rel="noopener noreferrer"
        className="link-ink mt-5 inline-block py-1 font-medium"
      >
        {copy.hero.orderLabel}
        <span className="sr-only">
          : {product.name}, {size.label}, {formatPrice(size.price)} (opens WhatsApp)
        </span>
      </a>
    </div>
  );
}
