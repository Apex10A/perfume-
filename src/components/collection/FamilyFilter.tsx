"use client";

import { motion } from "framer-motion";
import type { Family, FamilyInfo } from "@/types/product";

export type FilterValue = Family | "all";

type Props = {
  families: (FamilyInfo & { count: number })[];
  total: number;
  value: FilterValue;
  onChange: (value: FilterValue) => void;
  /** Desktop hover preview (dims non-matching cards without reordering). */
  onPreview: (value: FilterValue | null) => void;
};

/**
 * Scent family pills. Tap/click filters the grid; hovering a pill on desktop
 * only previews the matching scents. Scrolls sideways on phones.
 */
export function FamilyFilter({ families, total, value, onChange, onPreview }: Props) {
  const options = [{ id: "all" as const, label: "All", color: "var(--color-gold)", count: total }, ...families];

  return (
    <div
      role="group"
      aria-label="Filter by scent family"
      className="no-scrollbar -mx-5 flex snap-x scroll-px-5 gap-2 overflow-x-auto px-5 py-1 md:mx-0 md:flex-wrap md:px-0"
      onPointerLeave={() => onPreview(null)}
    >
      {options.map((o) => {
        const selected = value === o.id;
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(o.id)}
            onPointerEnter={(e) => e.pointerType === "mouse" && onPreview(o.id)}
            onFocus={() => onPreview(null)}
            className={`relative isolate inline-flex min-h-11 shrink-0 snap-start items-center gap-2 rounded-full border px-4 text-sm transition-colors duration-300 ${
              selected
                ? "border-transparent text-ink"
                : "border-line text-cream-muted hover:border-cream/30 hover:text-cream"
            }`}
          >
            {selected && (
              <motion.span
                layoutId="family-pill"
                aria-hidden="true"
                className="absolute inset-0 -z-10 rounded-full bg-gold"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span
              aria-hidden="true"
              className="size-2 rounded-full"
              style={{ background: selected ? "var(--color-ink)" : o.color }}
            />
            {o.label}
            <span className={selected ? "text-ink/70" : "text-cream-muted/70"}>{o.count}</span>
          </button>
        );
      })}
    </div>
  );
}
