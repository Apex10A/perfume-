"use client";

import { copy } from "@/config/brand";
import { products } from "@/config/products";
import { useFeatured } from "@/components/featured/FeaturedProvider";

/** 01–08 under the hero. The selected number is underlined. */
export function ScentPicker() {
  const { product: featured, setFeatured } = useFeatured();

  return (
    <div className="flex flex-col gap-2 py-4 md:flex-row md:items-center md:gap-10">
      <p className="label text-muted" aria-hidden="true">
        {copy.hero.pickerLabel}
      </p>
      <div
        role="group"
        aria-label={copy.hero.pickerName}
        className="grid grid-cols-8 md:flex md:gap-3"
      >
        {products.map((p) => {
          const selected = p.id === featured.id;
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={selected}
              aria-label={`${p.number} ${p.name}`}
              onClick={() => setFeatured(p.id)}
              className={`label relative min-h-11 tabular-nums transition-opacity duration-200 md:min-w-11 ${
                selected ? "text-ink" : "text-muted hover:opacity-60"
              }`}
            >
              {p.number}
              <span
                aria-hidden="true"
                className={`absolute inset-x-2.5 bottom-2 h-px origin-left bg-ink transition-transform duration-300 ease-(--ease-editorial) ${
                  selected ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
