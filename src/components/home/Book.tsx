import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { delay } from "@/components/home/motion";
import { ContactForm } from "@/components/forms/ContactForm";
import { book } from "@/content/en/home";

// The one action of the page. Every button on the home page lands here.
export function Book({ asPageTitle = false, children }: { asPageTitle?: boolean; children?: ReactNode }) {
  const Heading = asPageTitle ? "h1" : "h2";
  return (
    <section id="book" className="bg-ink py-12 text-slate-200 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div data-reveal>
          <p className="text-sm font-semibold text-violet-300">{book.eyebrow}</p>
          <Heading className="mt-3 text-[2rem] leading-[1.05] font-semibold text-white uppercase sm:text-5xl">{book.title}</Heading>
          <ol className="mt-6 space-y-4 sm:mt-8 sm:space-y-5">
            {book.steps.map((step, index) => (
              <li key={step.title} data-reveal style={delay(300 + index * 150)} className="flex gap-4">
                <span className="font-display grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-lg font-semibold text-ink">
                  {index + 1}
                </span>
                <div>
                  <p className="font-semibold text-white">{step.title}</p>
                  <p className="text-sm leading-6 text-slate-300">{step.copy}</p>
                </div>
              </li>
            ))}
          </ol>
          {children}
          <p className="mt-8 max-w-md text-xs leading-5 text-slate-400">{book.disclaimer}</p>
        </div>
        <div className="min-w-0" data-reveal style={delay(150)}>
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
