"use client";

import {
  AnimatePresence,
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Bottle } from "@/components/ui/Bottle";
import { ButtonLink } from "@/components/ui/Button";

export type HeroScene = {
  id: string;
  name: string;
  family: string;
  accent: string;
  bottle: string;
  alt: string;
};

type Props = {
  scenes: HeroScene[];
  eyebrow: string;
  /** Server-rendered headline (word reveal). */
  headline: ReactNode;
  subline: string;
  cta: { href: string; label: string };
  secondaryCta: { href: string; label: string };
  /** Server-rendered particle layer. */
  particles?: ReactNode;
};

/** Each scene owns this much extra scroll distance (in svh) while the hero is pinned. */
const SCROLL_PER_SCENE = 55;

/**
 * Opacity curve: fully visible around its own slot, fading into neighbours.
 * Offsets must stay inside [0, 1] and strictly increase: Framer hands
 * scroll-linked transforms to the browser's native animation engine,
 * which throws on anything else.
 */
function sceneRange(index: number, count: number) {
  if (count === 1) return { input: [0, 1], output: [1, 1] };
  const step = 1 / (count - 1);
  const c = index * step;
  const hold = step * 0.35;
  if (index === 0) return { input: [0, hold, step], output: [1, 1, 0] };
  if (index === count - 1) return { input: [1 - step, 1 - hold, 1], output: [0, 1, 1] };
  return { input: [c - step, c - hold, c + hold, c + step], output: [0, 1, 1, 0] };
}

function useSceneOpacity(progress: MotionValue<number>, index: number, count: number) {
  const { input, output } = sceneRange(index, count);
  return useTransform(progress, input, output, { clamp: true });
}

function BackgroundLayer({ progress, index, count, accent }: {
  progress: MotionValue<number>; index: number; count: number; accent: string;
}) {
  const opacity = useSceneOpacity(progress, index, count);
  return (
    <m.div
      className="absolute inset-0"
      style={{
        opacity,
        background: `radial-gradient(70% 55% at var(--glow-x) 42%, ${accent}66 0%, var(--color-indigo-deep) 52%, var(--color-ink) 88%)`,
      }}
    />
  );
}

function BottleLayer({ progress, index, count, scene, active }: {
  progress: MotionValue<number>; index: number; count: number; scene: HeroScene; active: boolean;
}) {
  const opacity = useSceneOpacity(progress, index, count);
  // Fully transparent layers are also hidden: inside the CSS-animated 3D parent,
  // the browser otherwise counts an opacity-0 bottle as the page's LCP image.
  const visibility = useTransform(opacity, (o) => (o <= 0.001 ? "hidden" : "visible"));
  const mask = `url("${scene.bottle}") center / contain no-repeat`;
  return (
    <m.div className="absolute inset-0" style={{ opacity, visibility }} aria-hidden={!active}>
      <Bottle
        src={scene.bottle}
        alt={active ? scene.alt : ""}
        width={420}
        sizes="(min-width: 768px) 420px, 60vw"
        eager={index === 0}
      />
      {/* Sheen clipped to the bottle's own silhouette. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden motion-reduce:hidden"
        style={{ mask, WebkitMask: mask } as CSSProperties}
      >
        <div className="absolute inset-y-0 left-0 w-1/3 animate-sheen bg-linear-to-r from-transparent via-white/30 to-transparent" />
      </div>
    </m.div>
  );
}

export function Hero({ scenes, eyebrow, headline, subline, cta, secondaryCta, particles }: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const count = scenes.length;
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.4 });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(count - 1, Math.max(0, Math.round(v * (count - 1))));
    setActive((prev) => (prev === next ? prev : next));
  });

  // Scroll-linked tilt (transform only). Off for reduced motion.
  const tiltZ = useTransform(smooth, [0, 1], [-5, 7]);
  const tiltX = useTransform(smooth, [0, 0.5, 1], [0, 12, 0]);
  const turnY = useTransform(smooth, [0, 1], [0, 30]);
  const scrollCue = useTransform(scrollYProgress, [0, 0.06], [1, 0]);

  const current = scenes[active];

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="relative"
      style={{ height: `${100 + (count - 1) * SCROLL_PER_SCENE}svh` }}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* Scent colour layers: opacity-only cross-fade. */}
        <div aria-hidden="true" className="absolute inset-0 bg-ink [--glow-x:50%] md:[--glow-x:74%]">
          {scenes.map((s, i) => (
            <BackgroundLayer key={s.id} progress={scrollYProgress} index={i} count={count} accent={s.accent} />
          ))}
        </div>

        {particles}

        <div className="container-page relative flex h-full flex-col items-center justify-center gap-4 pt-16 md:grid md:grid-cols-2 md:gap-12">
          {/* Bottle */}
          <div className="flex flex-col items-center md:order-2">
            <div className="relative aspect-2/3 h-[34svh] perspective-[1100px] md:h-[62svh]">
              <m.div
                className="absolute inset-0 transform-3d"
                // Always pass style: dropping it would leave the last transform in place.
                style={reduce ? { rotateZ: 0, rotateX: 0, rotateY: 0 } : { rotateZ: tiltZ, rotateX: tiltX, rotateY: turnY }}
              >
                {/*
                  Idle float + sway as CSS keyframes: the compositor runs them with
                  no per-frame JavaScript (a looping Framer animation fired a
                  callback every frame). Reduced motion: the global rule stops them.
                */}
                <div className="absolute inset-0 animate-bob transform-3d">
                  <div className="absolute inset-0 animate-sway transform-3d">
                    {scenes.map((s, i) => (
                      <BottleLayer
                        key={s.id}
                        progress={scrollYProgress}
                        index={i}
                        count={count}
                        scene={s}
                        active={i === active}
                      />
                    ))}
                  </div>
                </div>
              </m.div>
              {/* Soft floor shadow */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 left-1/2 h-4 w-3/4 -translate-x-1/2 rounded-[50%] bg-black/60 blur-md"
              />
            </div>

            {/* Current scent caption + progress dots */}
            <div className="mt-5 flex h-11 flex-col items-center justify-start text-center">
              <AnimatePresence mode="wait" initial={false}>
                <m.p
                  key={current.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                  className="text-sm text-cream-muted"
                >
                  <span className="eyebrow mr-2 text-[0.65rem]">{current.family}</span>
                  <span className="font-display text-lg text-cream">{current.name}</span>
                </m.p>
              </AnimatePresence>
              <div aria-hidden="true" className="mt-2 flex gap-1.5">
                {scenes.map((s, i) => (
                  <span
                    key={s.id}
                    className={`h-1 rounded-full transition-all duration-500 ${
                      i === active ? "w-6 bg-gold" : "w-1.5 bg-cream/30"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Copy */}
          <div className="text-center md:order-1 md:text-left">
            <p className="eyebrow mb-3 md:mb-4">{eyebrow}</p>
            <h1 id="hero-title" className="text-display-xl text-cream">
              {headline}
            </h1>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-cream-muted short:hidden md:mx-0 md:mt-5 md:text-lg">
              {subline}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 md:mt-8 md:justify-start">
              <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
              <ButtonLink href={secondaryCta.href} variant="ghost">
                {secondaryCta.label}
              </ButtonLink>
            </div>
          </div>
        </div>

        {/* Scroll cue (desktop) */}
        <m.div
          aria-hidden="true"
          style={{ opacity: scrollCue }}
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] tracking-[0.3em] text-cream-muted uppercase md:flex"
        >
          Scroll
          <span className="h-10 w-px bg-linear-to-b from-gold to-transparent" />
        </m.div>
      </div>
    </section>
  );
}
