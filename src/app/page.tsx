import { brand, copy, nav } from "@/config/brand";
import { discoverySet, familyLabel, fromPrice, products } from "@/config/products";
import { Bottle } from "@/components/ui/Bottle";
import { Rule } from "@/components/ui/Rule";
import { formatPrice } from "@/lib/format";

/**
 * Step 2 preview: the shell, type scale, rules and placeholder bottles.
 * Each block below is replaced by its real section in Steps 3–6.
 */
export default function Home() {
  return (
    <div className="shell">
      {/* Type scale preview (the real hero comes in Step 3). */}
      <section aria-labelledby="specimen" className="py-12 md:py-20">
        <p className="label text-muted">Type scale</p>
        <h1 id="specimen" className="mt-6 font-display text-hero">
          Lagos
          <br />
          <em>nights</em>
        </h1>
        <p className="mt-8 max-w-sm text-muted">{products[1].description}</p>
      </section>
      <Rule />

      <section id="index" aria-labelledby="index-title" className="py-12 md:py-20">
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
              <Bottle product={p} sizes="(min-width: 640px) 22vw, 45vw" className="mx-auto max-w-40" />
              <Rule tone="soft" className="mt-5" />
              <p className="label mt-3 text-muted">
                {p.number} · {familyLabel(p.family)}
              </p>
              <p className="mt-1 font-display text-item">{p.name}</p>
              <p className="mt-1 text-sm text-muted">from {formatPrice(fromPrice(p))}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Anchors for the rest of the nav; filled in by later steps. */}
      {nav.slice(1).map((item) => (
        <section key={item.href} id={item.href.slice(1)} aria-label={item.label} className="py-12">
          <Rule />
          <p className="label mt-6 text-muted">{item.label}: coming in a later step</p>
        </section>
      ))}

      <footer className="pb-12">
        <Rule />
        <p className="label mt-6 text-muted">
          {brand.name} · {discoverySet.name} {formatPrice(discoverySet.price)} · {brand.footerNote}
        </p>
      </footer>
    </div>
  );
}
