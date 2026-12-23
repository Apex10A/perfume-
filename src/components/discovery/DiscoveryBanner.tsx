"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Bottle } from "@/components/ui/Bottle";
import { buttonClass } from "@/components/ui/Button";
import { ChatIcon } from "@/components/ui/ChatIcon";
import { formatPrice } from "@/lib/format";
import { buildOrderLink } from "@/lib/whatsapp";

type Vial = { id: string; name: string; image: string; color: string };

type Props = {
  name: string;
  tagline: string;
  description: string;
  price: number;
  sizeLabel: string;
  vials: Vial[];
};

/** Fan geometry per vial, relative to the middle one. */
const SPREAD_X = 100; // % of a vial's width
const SPREAD_ROTATE = 10; // degrees; outer caps swing out, so keep it modest for 375px screens
const SPREAD_LIFT = 6; // % of a vial's height, outer vials drop for an arc

function FanVial({ vial, index, count, progress, reduce }: {
  vial: Vial; index: number; count: number; progress: MotionValue<number>; reduce: boolean;
}) {
  const offset = index - (count - 1) / 2;
  const x = useTransform(progress, [0, 1], ["0%", `${offset * SPREAD_X}%`]);
  const rotate = useTransform(progress, [0, 1], [offset * 2, offset * SPREAD_ROTATE]);
  const y = useTransform(progress, [0, 1], ["0%", `${Math.abs(offset) * SPREAD_LIFT}%`]);

  const final = { x: `${offset * SPREAD_X}%`, rotate: offset * SPREAD_ROTATE, y: `${Math.abs(offset) * SPREAD_LIFT}%` };

  return (
    <motion.div
      className="absolute bottom-0 left-1/2 w-11 -translate-x-1/2 origin-bottom md:w-18"
      style={{ ...(reduce ? final : { x, rotate, y }), zIndex: count - Math.abs(Math.round(offset)) }}
    >
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-2 mx-auto h-1/2 w-3/4 rounded-full opacity-50 blur-xl"
          style={{ background: vial.color }}
        />
        <Bottle src={vial.image} alt="" width={64} ratio={400 / 120} sizes="64px" className="relative" />
      </div>
    </motion.div>
  );
}

export function DiscoveryBanner({ name, tagline, description, price, sizeLabel, vials }: Props) {
  // Track the fan itself, not the section: on phones the copy sits above it,
  // so section progress would finish before the vials are even on screen.
  const fanRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: fanRef, offset: ["start end", "center center"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });

  return (
    <section
      id="discovery"
      aria-labelledby="discovery-title"
      className="relative overflow-hidden py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_70%_55%,rgb(201_151_63/0.16),transparent_70%)]"
      />
      <div className="container-page grid items-center gap-14 md:grid-cols-2 md:gap-12">
        <div>
          <SectionHeading id="discovery-title" eyebrow={name} title={tagline} intro={description} />
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Scents in the set">
            {vials.map((v) => (
              <li key={v.id} className="inline-flex items-center gap-2 rounded-full border border-line py-1 pr-3 pl-1.5 text-sm text-cream">
                <span aria-hidden="true" className="size-4 rounded-full" style={{ background: v.color }} />
                {v.name}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <p>
              <span className="font-display text-4xl text-gold-bright">{formatPrice(price)}</span>
              <span className="ml-2 text-sm text-cream-muted">{sizeLabel}</span>
            </p>
            <a
              href={buildOrderLink({ name }, { label: sizeLabel, price })}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("gold")}
            >
              <ChatIcon />
              Order the set
              <span className="sr-only">: {name}, {sizeLabel} (opens WhatsApp)</span>
            </a>
          </div>
        </div>

        {/* Vial fan: stacked at first, spreads open as the section scrolls into view. */}
        <div
          ref={fanRef}
          role="img"
          aria-label={`${vials.length} sample vials: ${vials.map((v) => v.name).join(", ")}`}
          className="relative mx-auto h-48 w-full max-w-md md:h-80"
        >
          {vials.map((v, i) => (
            <FanVial key={v.id} vial={v} index={i} count={vials.length} progress={progress} reduce={reduce} />
          ))}
          <div
            aria-hidden="true"
            className="absolute -bottom-3 left-1/2 h-4 w-2/3 -translate-x-1/2 rounded-[50%] bg-black/50 blur-md"
          />
        </div>
      </div>
    </section>
  );
}
