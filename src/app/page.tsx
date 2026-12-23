import { brand, nav } from "@/config/brand";
import { discoverySet } from "@/config/products";
import { Hero } from "@/components/hero/Hero";
import { ScentIndex } from "@/components/scent-index/ScentIndex";
import { Rule } from "@/components/ui/Rule";
import { formatPrice } from "@/lib/format";

/**
 * Home page. Hero and index are live; the blocks after them are
 * placeholders replaced by their real sections in Steps 5–6.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <ScentIndex />

      <div className="shell">
        {/* Anchors for the rest of the nav; filled in by later steps. */}
        <section id="notes" aria-label="Notes" className="py-12">
          <Rule />
          <p className="label mt-6 text-muted">Notes: coming in Step 5</p>
        </section>
        {nav.slice(2).map((item) => (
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
    </>
  );
}
