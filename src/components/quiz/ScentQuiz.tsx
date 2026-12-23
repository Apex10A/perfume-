"use client";

import { AnimatePresence, m } from "framer-motion";
import { useRef, useState } from "react";
import { copy } from "@/config/brand";
import { products } from "@/config/products";
import { quizQuestions } from "@/config/quiz";
import { Rule } from "@/components/ui/Rule";
import { formatPrice } from "@/lib/format";
import { recommend, type QuizAnswers } from "@/lib/recommend";
import { buildOrderLink } from "@/lib/whatsapp";

type Picks = Partial<Record<(typeof quizQuestions)[number]["id"], string>>;

const ease = [0.22, 1, 0.36, 1] as const;

/** Turns picked option ids into scoring answers once all three are in. */
function toAnswers(picks: Picks): QuizAnswers | null {
  const [occasion, mood, strength] = quizQuestions;
  const o = occasion.options.find((x) => x.id === picks.occasion);
  const md = mood.options.find((x) => x.id === picks.mood);
  const s = strength.options.find((x) => x.id === picks.strength);
  if (!o || !md || !s) return null;
  return { occasion: o.value, mood: md.value, strength: s.value };
}

/**
 * Dark section. Three numbered question rows; options are plain text
 * (native radio buttons underneath, so arrow keys and screen readers work).
 * The chosen option's underline draws in. When all three are answered,
 * "We suggest" cross-fades in and the scent name appears word by word.
 */
export function ScentQuiz() {
  const [picks, setPicks] = useState<Picks>({});
  const firstOption = useRef<HTMLInputElement>(null);
  const answers = toAnswers(picks);
  const result = answers ? recommend(products, answers) : null;

  function restart() {
    setPicks({});
    firstOption.current?.focus();
  }

  return (
    <section id="quiz" aria-labelledby="quiz-title" className="bg-ink text-on-dark">
      <div className="shell py-16 md:py-28">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 id="quiz-title" className="font-display text-section">
            {copy.quiz.title}
          </h2>
          <p className="max-w-xs text-muted-on-dark">{copy.quiz.aside}</p>
        </div>

        <Rule tone="dark" className="mt-10 md:mt-14" />

        {quizQuestions.map((q, qi) => (
          <fieldset key={q.id} className="m-0 min-w-0 border-0 p-0">
            <div className="grid gap-x-8 gap-y-4 py-8 md:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,1.4fr)] md:items-baseline md:py-10">
              {/* Legend for screen readers; the visible number and prompt sit in the grid. */}
              <legend className="sr-only">
                {q.number}. {q.prompt}
              </legend>
              <span className="label text-muted-on-dark" aria-hidden="true">
                {q.number}
              </span>
              <p className="font-display text-item" aria-hidden="true">
                {q.prompt}
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-1 md:gap-x-8">
                {q.options.map((o, oi) => {
                  const checked = picks[q.id] === o.id;
                  const inputId = `quiz-${q.id}-${o.id}`;
                  return (
                    <div key={o.id} className="relative">
                      <input
                        ref={qi === 0 && oi === 0 ? firstOption : undefined}
                        id={inputId}
                        type="radio"
                        name={q.id}
                        value={o.id}
                        checked={checked}
                        onChange={() => setPicks((p) => ({ ...p, [q.id]: o.id }))}
                        className="peer sr-only"
                      />
                      <label
                        htmlFor={inputId}
                        className={`relative inline-block cursor-pointer py-2 transition-opacity duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-on-dark ${
                          checked ? "text-on-dark" : "text-muted-on-dark hover:opacity-70"
                        }`}
                      >
                        {o.label}
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-0 bottom-1 h-px origin-left bg-on-dark transition-transform duration-500 ease-(--ease-editorial) ${
                            checked ? "scale-x-100" : "scale-x-0"
                          }`}
                        />
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>
            <Rule tone="dark" />
          </fieldset>
        ))}

        <div aria-live="polite" className="min-h-48 md:min-h-56">
          <AnimatePresence mode="wait">
            {result && (
              <m.div
                key={result.best.id}
                className="pt-10 md:grid md:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,1.4fr)] md:gap-x-8 md:pt-14"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
              >
                <p className="label text-muted-on-dark md:col-start-2">{copy.quiz.suggestion}</p>
                <div className="md:col-span-2 md:col-start-2">
                  <p className="mt-3 font-display text-section italic md:text-[clamp(3rem,6vw,5.5rem)]">
                    {result.best.name.split(" ").map((word, i) => [
                      // Real spaces between words, so screen readers and copy-paste see "Midnight Kola".
                      i > 0 && " ",
                      <m.span
                        key={i}
                        className="inline-block"
                        initial={{ opacity: 0, y: "0.35em" }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 + i * 0.16, ease }}
                      >
                        {word}
                      </m.span>,
                    ])}
                  </p>
                  <p className="mt-3 max-w-md text-muted-on-dark">
                    {result.best.number} · {result.best.notes}.
                  </p>
                  <div className="mt-6 flex flex-wrap items-baseline gap-x-8 gap-y-3">
                    <a
                      href={buildOrderLink(result.best, result.best.sizes[0])}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-ink py-1 font-medium"
                    >
                      {copy.quiz.orderLabel}
                      <span className="sr-only">
                        : {result.best.name}, {result.best.sizes[0].label} (opens WhatsApp)
                      </span>
                    </a>
                    <span className="text-muted-on-dark">
                      {result.best.sizes[0].label} · {formatPrice(result.best.sizes[0].price)}
                    </span>
                    {result.alternative && (
                      <span className="text-muted-on-dark">
                        {copy.quiz.alsoTry}{" "}
                        <span className="font-display italic text-on-dark">{result.alternative.name}</span>
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={restart}
                      className="label py-2 text-muted-on-dark transition-opacity duration-200 hover:opacity-70"
                    >
                      {copy.quiz.restart}
                    </button>
                  </div>
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
