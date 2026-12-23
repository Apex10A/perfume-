import { brand } from "@/config/brand";
import { discoverySet, products } from "@/config/products";
import { formatPrice } from "@/lib/format";

// Temporary Step 1 page: proves config, fonts and formatting work.
// Replaced by the real sections from Step 2 onward.
export default function Home() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-16">
      <h1 className="font-display text-5xl text-gold-bright">{brand.name}</h1>
      <p className="mt-2 text-cream-muted">{brand.tagline}</p>
      <ul className="mt-10 space-y-3">
        {products.map((p) => (
          <li key={p.id} className="flex justify-between gap-4 border-b border-white/10 pb-3">
            <span className="font-display text-xl">{p.name}</span>
            <span className="text-sm text-cream-muted">
              {p.sizes.map((s) => `${s.label} ${formatPrice(s.price)}`).join(" · ")}
            </span>
          </li>
        ))}
        <li className="flex justify-between gap-4">
          <span className="font-display text-xl">{discoverySet.name}</span>
          <span className="text-sm text-cream-muted">{formatPrice(discoverySet.price)}</span>
        </li>
      </ul>
      <p className="mt-12 text-xs text-cream-muted">{brand.footerNote}</p>
    </main>
  );
}
