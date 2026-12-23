"use client";

import { m } from "framer-motion";
import { copy } from "@/config/brand";
import { useFeatured } from "@/components/featured/FeaturedProvider";
import { Rule } from "@/components/ui/Rule";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * "How a scent unfolds": the featured scent's top, heart and base notes in
 * three columns split by vertical soft rules (stacked with horizontal rules
 * on phones). Columns fade in left to right and the note names slide up.
 * Keyed by the featured scent, so it plays again when that changes.
 */
export function Notes() {
  const { product } = useFeatured();

  return (
    <section id="notes" aria-labelledby="notes-title" className="shell py-14 md:py-24">
      <Rule />
      <div className="mt-10 flex flex-col justify-between gap-4 md:mt-14 md:flex-row md:items-end">
        <h2 id="notes-title" className="font-display text-section">
          {copy.notes.title}
        </h2>
        <p className="max-w-xs text-muted" aria-live="polite">
          {copy.notes.asidePrefix} <span className="text-ink italic font-display text-lg">{product.name}</span>.{" "}
          {copy.notes.asideHint}
        </p>
      </div>

      <div key={product.id} className="mt-10 grid md:mt-14 md:grid-cols-3">
        {copy.notes.layers.map((layer, i) => {
          const note = product[layer.key][0];
          return (
            <m.div
              key={layer.key}
              className={`border-rule py-7 md:py-2 ${
                i > 0 ? "border-t md:border-t-0 md:border-l md:pl-8 lg:pl-12" : ""
              } ${i < 2 ? "md:pr-8 lg:pr-12" : ""}`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.8, delay: i * 0.18, ease: "easeOut" }}
            >
              <p className="label text-muted">
                {layer.label} · {layer.when}
              </p>
              <div className="overflow-hidden pb-1">
                <m.h3
                  className="mt-4 font-display text-item"
                  initial={{ y: "60%" }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.9, delay: 0.08 + i * 0.18, ease }}
                >
                  {note.name}
                </m.h3>
              </div>
              <p className="mt-2 max-w-xs text-muted">{note.description}</p>
            </m.div>
          );
        })}
      </div>
    </section>
  );
}
