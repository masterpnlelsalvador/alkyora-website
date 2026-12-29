"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import { Container } from "@/components/ui/Container";
import { ArrowIcon } from "@/components/home/icons";
import { action, guide } from "@/content/en/home";
import { openBooking } from "@/lib/prefill";

type Answers = Partial<Record<(typeof guide.questions)[number]["id"], string>>;

type Recommendation = {
  need: string;
  price: string;
  why: string;
};

// Diego's rules (approved 2026-12-29).
function recommend(answers: Answers): Recommendation {
  const { website, messages, goal } = answers;

  if (messages === "I have an automation, but it fails") {
    return {
      need: "Alkyora Automations",
      price: "From $800",
      why: "Rebuild the flow with checks and alerts, so it stops failing quietly. Monitoring can keep it that way, from $90/mo.",
    };
  }
  const noWorkingSite = website !== "Yes, and it works";
  if (goal === "Both" || (noWorkingSite && (messages === "Some get lost" || goal === "Answer fast without doing it myself"))) {
    return {
      need: "Complete system",
      price: "From $2,200",
      why: "You need both pieces: a page that brings in messages, and an automation that answers them.",
    };
  }
  if (website === "Yes, and it works") {
    return {
      need: "Alkyora Automations",
      price: "From $800",
      why: "Your page already brings people in. Next: answer and follow up without doing it by hand.",
    };
  }
  return {
    need: "Alkyora SmartWeb",
    price: "From $650",
    why: "Start with a page that gets people to write to you. You're keeping up with messages for now.",
  };
}

export function Guide() {
  const [answers, setAnswers] = useState<Answers>({});
  const complete = guide.questions.every((question) => answers[question.id]);
  const result = complete ? recommend(answers) : null;

  function book() {
    if (!result) return;
    const lines = guide.questions.map((question) => `- ${question.label} ${answers[question.id]}`);
    openBooking({
      need: result.need,
      message: `My answers to "Which one do I need?":\n${lines.join("\n")}\nSuggested: ${result.need}`,
    });
  }

  return (
    <section id="which-one" className="bg-pearl py-12 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div data-reveal>
          <p className="text-sm font-semibold text-violet">{guide.eyebrow}</p>
          <h2 className="mt-3 text-[2rem] leading-[1.05] font-semibold uppercase sm:text-5xl">{guide.title}</h2>
        </div>

        <div data-reveal className="min-w-0 rounded-xl border border-line bg-white p-5 sm:p-7" style={{ "--d": "120ms" } as CSSProperties}>
          <div className="space-y-7">
            {guide.questions.map((question, index) => (
              <fieldset key={question.id}>
                <legend className="text-base font-semibold text-ink">
                  <span className="text-violet">{index + 1}.</span> {question.label}
                </legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {question.options.map((option) => {
                    const active = answers[question.id] === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setAnswers((current) => ({ ...current, [question.id]: option }))}
                        className={`min-h-11 rounded-md border px-3.5 py-2 text-left text-sm transition ${
                          active
                            ? "scale-[1.03] border-violet bg-violet text-white"
                            : "border-line bg-white text-ink hover:border-violet"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>

          <div aria-live="polite">
            {result ? (
              <div key={result.need} className="rise-in mt-8 rounded-lg bg-ink p-5 text-slate-200 sm:p-6">
                <p className="text-sm font-semibold text-violet-300">Start with</p>
                <p className="font-display mt-1 text-3xl font-semibold text-white uppercase">{result.need}</p>
                <p className="text-sm font-semibold text-white">{result.price}</p>
                <p className="mt-3 leading-7">{result.why}</p>
                <button
                  type="button"
                  onClick={book}
                  className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-white px-6 font-semibold text-ink transition hover:bg-pearl sm:w-auto"
                >
                  {action.label}
                  <ArrowIcon className="h-4 w-4" />
                </button>
                <p className="mt-2 text-xs text-slate-400">Your answers go into the form, so you don&apos;t have to type them.</p>
              </div>
            ) : (
              <p className="mt-8 text-sm text-ink-muted">Answer the three questions to see where to start.</p>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
