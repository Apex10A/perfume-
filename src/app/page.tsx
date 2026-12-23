import { brand, nav } from "@/config/brand";
import { discoverySet } from "@/config/products";
import { Hero } from "@/components/hero/Hero";
import { Notes } from "@/components/notes/Notes";
import { ScentQuiz } from "@/components/quiz/ScentQuiz";
import { ScentIndex } from "@/components/scent-index/ScentIndex";
import { Rule } from "@/components/ui/Rule";
import { formatPrice } from "@/lib/format";

/**
 * Home page. Hero, index, notes and quiz are live; the discovery set and
 * footer placeholders are replaced in Step 6.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <ScentIndex />
      <Notes />
      <ScentQuiz />

      <div className="shell">
        {/* Anchors for the rest of the nav; filled in by later steps. */}
        {nav.slice(3).map((item) => (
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
