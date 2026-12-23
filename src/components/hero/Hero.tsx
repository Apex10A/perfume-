"use client";

import { useRef } from "react";
import { copy } from "@/config/brand";
import { useFeatured } from "@/components/featured/FeaturedProvider";
import { Rule } from "@/components/ui/Rule";
import { HeroBottle } from "./HeroBottle";
import { HeroDetails } from "./HeroDetails";
import { HeroTitle } from "./HeroTitle";
import { ScentPicker } from "./ScentPicker";

/**
 * Title, bottle, description column; the 01–08 picker; then a closing rule.
 * Phones: title on top, then bottle and description side by side.
 * Desktop: title | bottle | description across 12 columns.
 */
export function Hero() {
  const { product } = useFeatured();
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section ref={sectionRef} aria-labelledby="hero-title" className="shell">
      <p className="sr-only" aria-live="polite">
        {copy.hero.nowFeaturing} {product.name}
      </p>

      <div className="grid grid-cols-12 items-end gap-x-5 gap-y-8 pt-10 pb-8 md:gap-x-8 md:pt-16 md:pb-12 lg:pt-20">
        <div id="hero-title" className="col-span-12 lg:col-span-6">
          <HeroTitle key={product.id} product={product} />
        </div>

        <div className="col-span-5 self-center md:col-span-4 lg:col-span-3 lg:self-end">
          <HeroBottle product={product} sectionRef={sectionRef} />
        </div>

        <div className="col-span-7 self-center md:col-span-6 md:col-start-7 lg:col-span-3 lg:self-end">
          <HeroDetails key={product.id} product={product} />
        </div>
      </div>

      <Rule tone="soft" />
      <ScentPicker />
      <Rule />
    </section>
  );
}
