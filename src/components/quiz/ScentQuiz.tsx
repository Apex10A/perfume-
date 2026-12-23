"use client";

import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Bottle } from "@/components/ui/Bottle";
import { buttonClass } from "@/components/ui/Button";
import { ChatIcon } from "@/components/ui/ChatIcon";
import type { QuizQuestion } from "@/config/quiz";
import { formatPrice } from "@/lib/format";
import { recommend, type QuizAnswers } from "@/lib/recommend";
import { buildOrderLink } from "@/lib/whatsapp";
import type { Family, Occasion, Product, Strength } from "@/types/product";

type Copy = {
  eyebrow: string;
  title: string;
  intro: string;
  resultEyebrow: string;
  alsoTry: string;
  restart: string;
  seeDetails: string;
};

type Props = {
  products: Product[];
  questions: [QuizQuestion<Occasion>, QuizQuestion<Family[]>, QuizQuestion<Strength>];
  copy: Copy;
};

type Picks = (string | undefined)[];

const ease = [0.22, 1, 0.36, 1] as const;

/** Slide direction follows navigation: forward slides left, back slides right. */
const slide: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 60 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.45, ease } },
  exit: (dir: number) => ({ opacity: 0, x: dir * -60, transition: { duration: 0.25, ease } }),
};

const cards: Variants = {
  center: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
};
const card: Variants = {
  enter: { opacity: 0, y: 16 },
  center: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
};

export function ScentQuiz({ products, questions, copy }: Props) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [picks, setPicks] = useState<Picks>([]);
  const interacted = useRef(false);

  const done = step >= questions.length;

  const result = (() => {
    if (!done) return null;
    const [o, m, s] = questions.map((q, i) => q.options.find((opt) => opt.id === picks[i]));
    if (!o || !m || !s) return null;
    const answers: QuizAnswers = {
      occasion: o.value as Occasion,
      mood: m.value as Family[],
      strength: s.value as Strength,
    };
    return { ...recommend(products, answers), labels: [o.label, m.label, s.label] };
  })();

  // Move focus with the quiz once the new panel has actually mounted. With
  // AnimatePresence mode="wait" the next panel only mounts after the old one
  // has exited, so callback refs (not an effect on `step`) are the right hook.
  // Never on page load: only after the user has answered something.
  const focusQuestion = useCallback((el: HTMLHeadingElement | null) => {
    if (el && interacted.current) el.focus({ preventScroll: true });
  }, []);
  const revealResult = useCallback(
    (el: HTMLDivElement | null) => {
      if (!el || !interacted.current) return;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
      el.focus({ preventScroll: true });
    },
    [reduce],
  );

  const choose = (optionId: string) => {
    interacted.current = true;
    setPicks((p) => {
      const next = [...p];
      next[step] = optionId;
      return next;
    });
    setDir(1);
    setStep((s) => s + 1);
  };

  const back = () => {
    interacted.current = true;
    setDir(-1);
    setStep((s) => Math.max(0, s - 1));
  };

  const restart = () => {
    interacted.current = true;
    setDir(-1);
    setPicks([]);
    setStep(0);
  };

  const q = questions[Math.min(step, questions.length - 1)];

  return (
    <section id="quiz" aria-labelledby="quiz-title" className="relative overflow-hidden bg-indigo-deep/60 py-24 md:py-32">
      <div className="container-page">
        <SectionHeading id="quiz-title" align="center" eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />

        <div className="mx-auto mt-12 max-w-3xl">
          {/* Progress */}
          <div className="mb-8 flex items-center gap-4">
            <div
              role="progressbar"
              aria-label="Quiz progress"
              aria-valuemin={0}
              aria-valuemax={questions.length}
              aria-valuenow={Math.min(step, questions.length)}
              className="h-1 flex-1 overflow-hidden rounded-full bg-cream/10"
            >
              <motion.div
                className="h-full origin-left rounded-full bg-gold"
                initial={false}
                animate={{ scaleX: Math.min(step, questions.length) / questions.length }}
                transition={{ duration: 0.5, ease }}
              />
            </div>
            <p className="w-24 text-right text-xs text-cream-muted tabular-nums">
              {done ? "Done" : `Question ${step + 1} of ${questions.length}`}
            </p>
          </div>

          <div className="relative min-h-[26rem] md:min-h-[22rem]">
            <AnimatePresence mode="wait" custom={dir} initial={false}>
              {!done ? (
                <motion.div key={q.id} custom={dir} variants={slide} initial="enter" animate="center" exit="exit">
                  <h3
                    ref={focusQuestion}
                    tabIndex={-1}
                    className="text-center text-display-md text-cream outline-none"
                  >
                    {q.prompt}
                  </h3>
                  <motion.ul
                    variants={cards}
                    className={`mt-8 grid gap-3 ${q.options.length === 3 ? "sm:grid-cols-3" : "grid-cols-2"}`}
                  >
                    {q.options.map((opt) => {
                      const selected = picks[step] === opt.id;
                      return (
                        <motion.li key={opt.id} variants={card}>
                          <button
                            type="button"
                            onClick={() => choose(opt.id)}
                            aria-pressed={selected}
                            className={`group relative flex h-full min-h-32 w-full flex-col items-start justify-end gap-1 overflow-hidden rounded-2xl border p-4 text-left transition-[border-color,transform,background-color] duration-300 hover:-translate-y-0.5 active:scale-[0.98] md:min-h-36 md:p-5 ${
                              selected ? "border-gold bg-ink-raised" : "border-line bg-ink-soft/80 hover:border-cream/30"
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className="absolute -top-6 -right-6 size-24 rounded-full opacity-40 blur-xl transition-opacity duration-500 group-hover:opacity-80"
                              style={{ background: opt.color }}
                            />
                            <span
                              aria-hidden="true"
                              className="mb-auto size-3 rounded-full ring-2 ring-white/10"
                              style={{ background: opt.color }}
                            />
                            <span className="font-display text-2xl leading-tight text-cream">{opt.label}</span>
                            <span className="text-sm text-cream-muted">{opt.description}</span>
                          </button>
                        </motion.li>
                      );
                    })}
                  </motion.ul>
                  {step > 0 && (
                    <div className="mt-6 text-center">
                      <button
                        type="button"
                        onClick={back}
                        className="inline-flex min-h-11 items-center gap-2 px-3 text-sm text-cream-muted transition-colors hover:text-gold-bright"
                      >
                        <span aria-hidden="true">←</span> Back
                      </button>
                    </div>
                  )}
                </motion.div>
              ) : (
                result && (
                  <motion.div
                    key="result"
                    ref={revealResult}
                    tabIndex={-1}
                    aria-labelledby="quiz-result-title"
                    custom={dir}
                    variants={slide}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="outline-none"
                  >
                    <QuizResult result={result} copy={copy} onRestart={restart} />
                  </motion.div>
                )
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function QuizResult({
  result,
  copy,
  onRestart,
}: {
  result: { best: Product; alternative?: Product; labels: string[] };
  copy: Copy;
  onRestart: () => void;
}) {
  const { best, alternative, labels } = result;
  const size = best.sizes[0];

  return (
    <div className="relative grid items-center gap-8 rounded-3xl border border-line bg-ink-soft/80 p-6 md:grid-cols-[1fr_1.4fr] md:p-10">
      {/* Reveal: glow blooms, then the bottle springs up into place. */}
      <div className="relative flex justify-center">
        <motion.div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 size-56 -translate-1/2 rounded-full blur-3xl"
          style={{ background: best.accent }}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 0.55, scale: 1 }}
          transition={{ duration: 1.1, ease }}
        />
        <motion.div
          className="relative w-32 md:w-44"
          initial={{ opacity: 0, y: 40, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.15 }}
        >
          <Bottle src={best.images.bottle} alt={best.images.alt} width={176} sizes="176px" />
        </motion.div>
      </div>

      <motion.div
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.35 } } }}
        className="text-center md:text-left"
      >
        {[
          <p key="e" className="eyebrow">{copy.resultEyebrow}</p>,
          <h3 key="t" id="quiz-result-title" className="mt-2 text-display-lg text-cream">{best.name}</h3>,
          <p key="g" className="mt-2 font-display text-xl text-cream-muted italic">{best.tagline}</p>,
          <p key="w" className="mt-4 text-sm text-cream-muted">
            For {labels.map((l) => l.toLowerCase()).join(" · ")}
          </p>,
          <div key="a" className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
            <a
              href={buildOrderLink(best, size)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("gold")}
            >
              <ChatIcon />
              Order · {formatPrice(size.price)}
              <span className="sr-only">: {best.name}, {size.label} (opens WhatsApp)</span>
            </a>
            <Link href={`/scent/${best.id}`} scroll={false} className={buttonClass("ghost")}>
              {copy.seeDetails}
            </Link>
          </div>,
          <div key="r" className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm md:justify-start">
            {alternative && (
              <p className="text-cream-muted">
                {copy.alsoTry}{" "}
                <Link href={`/scent/${alternative.id}`} scroll={false} className="text-gold-bright underline-offset-4 hover:underline">
                  {alternative.name}
                </Link>
              </p>
            )}
            <button
              type="button"
              onClick={onRestart}
              className="inline-flex min-h-11 items-center px-2 text-cream-muted transition-colors hover:text-gold-bright"
            >
              ↺ {copy.restart}
            </button>
          </div>,
        ].map((node, i) => (
          <motion.div
            key={i}
            variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }}
          >
            {node}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
