"use client";

import { motion } from "framer-motion";
import { formatPrice } from "@/lib/format";
import type { Size } from "@/types/product";

type Props = {
  name: string;
  sizes: Size[];
  value: number;
  onChange: (index: number) => void;
};

/** Native radio buttons (keyboard arrows work), styled as pills with a sliding highlight. */
export function SizeSelector({ name, sizes, value, onChange }: Props) {
  return (
    <fieldset>
      <legend className="eyebrow mb-3">Choose a size</legend>
      <div className="flex flex-wrap gap-2">
        {sizes.map((s, i) => {
          const checked = i === value;
          return (
            <label
              key={s.label}
              className={`relative isolate flex min-h-12 cursor-pointer flex-col justify-center rounded-xl border px-4 py-2 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-gold-bright ${
                checked ? "border-gold text-ink" : "border-line text-cream hover:border-cream/30"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={i}
                checked={checked}
                onChange={() => onChange(i)}
                className="sr-only"
              />
              {checked && (
                <motion.span
                  layoutId={`${name}-highlight`}
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 rounded-[0.7rem] bg-gold"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="text-sm font-medium">{s.label}</span>
              <span className={`text-xs ${checked ? "text-ink/75" : "text-cream-muted"}`}>{formatPrice(s.price)}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
