import { brand } from "@/config/brand";
import { discoverySet, familyLabel, products } from "@/config/products";
import { formatPrice } from "@/lib/format";

// Temporary Step 1 page: proves the config, fonts and price formatting.
// Replaced section by section from Step 2 onward.
export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-16 md:px-12">
      <h1 className="font-display text-6xl">
        {brand.name} <em className="italic">index</em>
      </h1>
      <ul className="mt-10 border-t border-ink">
        {products.map((p) => (
          <li key={p.id} className="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-b border-rule py-4">
            <span className="text-xs tracking-[2px]">{p.number}</span>
            <span className="font-display text-3xl">{p.name}</span>
            <span className="text-sm text-muted">{familyLabel(p.family)}</span>
            <span className="text-sm text-muted">{p.notes}</span>
            <span aria-hidden="true" className="size-3" style={{ background: p.liquid }} />
            <span className="ml-auto text-sm">{p.sizes.map((s) => `${s.label} ${formatPrice(s.price)}`).join(" · ")}</span>
          </li>
        ))}
        <li className="flex items-baseline gap-6 border-b border-rule py-4">
          <span className="font-display text-3xl">{discoverySet.name}</span>
          <span className="ml-auto text-sm">{formatPrice(discoverySet.price)}</span>
        </li>
      </ul>
      <p className="mt-10 text-xs text-muted">{brand.footerNote}</p>
    </main>
  );
}
