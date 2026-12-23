import { brand, copy, nav } from "@/config/brand";
import {
  discoverySet,
  familyLabel,
  fromPrice,
  products,
} from "@/config/products";
import { Hero } from "@/components/hero/Hero";
import { Bottle } from "@/components/ui/Bottle";
import { Rule } from "@/components/ui/Rule";
import { formatPrice } from "@/lib/format";

/**
 * Home page. The hero is live; the blocks below it are placeholders
 * replaced by their real sections in Steps 4–6.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <div className="shell">
        <section
          id="index"
          aria-labelledby="index-title"
          className="py-12 md:py-20"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 id="index-title" className="font-display text-section">
              {copy.index.title}
            </h2>
            <p className="max-w-xs text-muted">{copy.index.aside}</p>
          </div>

          {/* Placeholder bottles: one silhouette, eight liquids. */}
          <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-4 md:mt-14 md:gap-x-12">
            {products.map((p) => (
              <li key={p.id}>
                <Bottle
                  product={p}
                  sizes="(min-width: 640px) 22vw, 45vw"
                  className="mx-auto max-w-40"
                />
                <Rule tone="soft" className="mt-5" />
                <p className="label mt-3 text-muted">
                  {p.number} · {familyLabel(p.family)}
                </p>
                <p className="mt-1 font-display text-item">{p.name}</p>
                <p className="mt-1 text-sm text-muted">
                  from {formatPrice(fromPrice(p))}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Anchors for the rest of the nav; filled in by later steps. */}
        {nav.slice(1).map((item) => (
          <section
            key={item.href}
            id={item.href.slice(1)}
            aria-label={item.label}
            className="py-12"
          >
            <Rule />
            <p className="label mt-6 text-muted">
              {item.label}: coming in a later step
            </p>
          </section>
        ))}

        <footer className="pb-12">
          <Rule />
          <p className="label mt-6 text-muted">
            {brand.name} · {discoverySet.name} {formatPrice(discoverySet.price)}{" "}
            · {brand.footerNote}
          </p>
        </footer>
      </div>
    </>
  );
}
