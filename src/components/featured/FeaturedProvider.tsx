"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { brand } from "@/config/brand";
import { products } from "@/config/products";
import type { Product } from "@/types/product";

type Featured = {
  product: Product;
  /** 1-based position in the catalogue, for "No. 02 of 08". */
  position: number;
  total: number;
  setFeatured: (id: string) => void;
};

const FeaturedContext = createContext<Featured | null>(null);

/**
 * The featured scent drives the masthead counter, the hero and the Notes
 * section. It opens on brand.featuredDefault.
 */
export function FeaturedProvider({ children }: { children: ReactNode }) {
  const [id, setId] = useState<string>(brand.featuredDefault);

  const value = useMemo(() => {
    const index = Math.max(
      0,
      products.findIndex((p) => p.id === id),
    );
    return {
      product: products[index],
      position: index + 1,
      total: products.length,
      setFeatured: setId,
    };
  }, [id]);

  return <FeaturedContext.Provider value={value}>{children}</FeaturedContext.Provider>;
}

export function useFeatured() {
  const ctx = useContext(FeaturedContext);
  if (!ctx) throw new Error("useFeatured must be used inside <FeaturedProvider>");
  return ctx;
}
