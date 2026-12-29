"use client";

import { Container } from "@/components/ui/Container";
import { delay } from "@/components/home/motion";
import { ArrowIcon } from "@/components/home/icons";
import { scenarios } from "@/content/en/home";
import { openBooking } from "@/lib/prefill";

export function Scenarios() {
  return (
    <section id="sound-familiar" className="bg-pearl py-12 sm:py-24">
      <Container>
        <div className="max-w-2xl" data-reveal>
          <p className="text-sm font-semibold text-violet">{scenarios.eyebrow}</p>
          <h2 className="mt-3 text-[2rem] leading-[1.05] font-semibold uppercase sm:text-5xl">{scenarios.title}</h2>
          <p className="mt-4 text-base leading-7 sm:text-lg sm:leading-8">{scenarios.intro}</p>
        </div>

        <ol className="mt-8 border-t border-line sm:mt-10">
          {scenarios.items.map((item, index) => (
            <li key={item.title} data-reveal style={delay(index * 120)} className="grid gap-3 border-b border-line py-5 sm:py-7 md:grid-cols-[0.9fr_1.3fr_auto] md:items-start md:gap-10">
              <div>
                <span className="font-display text-sm font-semibold text-violet">0{index + 1}</span>
                <h3 className="mt-1 text-2xl leading-tight font-semibold">{item.title}</h3>
                <p className="mt-1 hidden text-sm text-ink-muted sm:block">{item.who}</p>
              </div>
              <div className="space-y-2 leading-7">
                <p>{item.problem}</p>
                <p className="text-sm text-ink-muted">
                  <span className="font-semibold text-ink">What fixes it:</span> {item.fix}
                </p>
              </div>
              <button
                type="button"
                onClick={() => openBooking({ need: item.need, message: item.prefill })}
                className="inline-flex min-h-11 items-center gap-2 justify-self-start rounded-md border border-ink/15 bg-white px-4 text-sm font-semibold text-ink transition hover:border-violet hover:text-violet"
              >
                This is me<span className="sr-only">: {item.title}</span>
                <ArrowIcon className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-sm text-ink-muted">{scenarios.label}</p>
      </Container>
    </section>
  );
}
