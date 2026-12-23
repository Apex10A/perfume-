"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/layout/SectionHeading";
import type { FamilyInfo, Product, ProductType } from "@/types/product";
import { FamilyFilter, type FilterValue } from "./FamilyFilter";
import { ProductCard } from "./ProductCard";

type Props = {
  products: Product[];
  families: FamilyInfo[];
  typeLabels: Record<ProductType, string>;
  heading: { eyebrow: string; title: string; intro: string };
};

const ease = [0.22, 1, 0.36, 1] as const;

export function Collection({ products, families, typeLabels, heading }: Props) {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [preview, setPreview] = useState<FilterValue | null>(null);

  const familyById = useMemo(() => new Map(families.map((f) => [f.id, f])), [families]);
  const familiesWithCounts = useMemo(
    () =>
      families
        .map((f) => ({ ...f, count: products.filter((p) => p.family === f.id).length }))
        .filter((f) => f.count > 0),
    [families, products],
  );

  const visible = filter === "all" ? products : products.filter((p) => p.family === filter);
  const previewing = filter === "all" && preview && preview !== "all" ? preview : null;
  const activeLabel = filter === "all" ? null : familyById.get(filter)?.label;

  return (
    <section id="collection" aria-labelledby="collection-title" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeading id="collection-title" {...heading} />

        <div className="sticky top-16 z-20 -mx-5 mt-10 bg-ink/80 px-5 py-3 backdrop-blur-md md:static md:mx-0 md:bg-transparent md:px-0 md:backdrop-blur-none">
          <FamilyFilter
            families={familiesWithCounts}
            total={products.length}
            value={filter}
            onChange={setFilter}
            onPreview={setPreview}
          />
        </div>

        <p aria-live="polite" className="sr-only">
          {activeLabel ? `Showing ${visible.length} ${activeLabel} scents` : `Showing all ${visible.length} scents`}
        </p>

        <LayoutGroup>
          <motion.ul layout className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:mt-8 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((p) => {
                const fam = familyById.get(p.family)!;
                return (
                  <motion.li
                    key={p.id}
                    layout
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.45, ease, layout: { type: "spring", stiffness: 300, damping: 32 } }}
                  >
                    <ProductCard
                      product={p}
                      familyLabel={fam.label}
                      familyColor={fam.color}
                      typeLabels={[...new Set(p.sizes.map((s) => typeLabels[s.type]))]}
                      fromPrice={Math.min(...p.sizes.map((s) => s.price))}
                      dimmed={previewing !== null && p.family !== previewing}
                    />
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
      </div>
    </section>
  );
}
