"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
};

const ease = [0.22, 1, 0.36, 1] as const;

/** Section heading that slides up as it enters the viewport. */
export function SectionHeading({ id, eyebrow, title, intro, align = "left" }: Props) {
  const center = align === "center";
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 0.8, ease }}
      className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}
    >
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 id={id} className="text-display-lg text-cream">
        {title}
      </h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-cream-muted md:text-lg">{intro}</p>}
    </motion.div>
  );
}
