"use client";

import { copy } from "@/config/brand";
import { useFeatured } from "@/components/featured/FeaturedProvider";

const pad = (n: number) => String(n).padStart(2, "0");

/** "No. 02 of 08": the featured scent's place in the catalogue. */
export function FeaturedCounter({ className = "" }: { className?: string }) {
  const { position, total, product } = useFeatured();
  return (
    <p className={`label tabular-nums ${className}`}>
      <span className="sr-only">
        {copy.masthead.counterLabel}: {product.name},{" "}
      </span>
      {copy.masthead.counterPrefix} {pad(position)} {copy.masthead.counterOf} {pad(total)}
    </p>
  );
}
