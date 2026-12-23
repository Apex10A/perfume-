import Image from "next/image";
import type { Product } from "@/types/product";

type BottleProps = {
  product: Pick<Product, "image">;
  /** Rendered width hint for the browser, e.g. "(min-width: 768px) 30vw, 60vw". */
  sizes: string;
  /** Load straight away (above the fold). Everything else lazy-loads. */
  eager?: boolean;
  className?: string;
};

/**
 * Every bottle on the site goes through this component, so swapping the
 * placeholder SVGs for the owner's cut-out WebP images only touches
 * src/config/products.ts. Images are 2:3 (portrait) with a transparent background.
 */
export function Bottle({ product, sizes, eager = false, className = "" }: BottleProps) {
  return (
    <Image
      src={product.image.src}
      alt={product.image.alt}
      width={400}
      height={600}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      className={`h-auto w-full select-none ${className}`}
      draggable={false}
    />
  );
}
