import type { CSSProperties } from "react";
import { Container } from "@/components/ui/Container";
import { ActionLink } from "@/components/home/ActionLink";
import { CheckIcon } from "@/components/home/icons";
import { hero } from "@/content/en/home";

// Splits the headline so the second sentence (the promise) can carry the accent color,
// and each word can come in one after another.
const [firstSentence, ...rest] = hero.headline.split(". ");
const firstWords = `${firstSentence}.`.split(" ");
const secondWords = rest.join(". ").split(" ");

function Words({ words, offset }: { words: string[]; offset: number }) {
  return words.map((word, index) => (
    <span key={`${word}-${index}`}>
      <span className="hero-word" style={{ "--i": offset + index } as CSSProperties}>
        {word}
      </span>{" "}
    </span>
  ));
}

export function Hero() {
  return (
    <section className="border-b border-line bg-white">
      <Container className="grid gap-10 pt-10 pb-12 sm:pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:py-16">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-violet">{hero.eyebrow}</p>
          <h1 className="mt-4 text-[2.55rem] leading-[1.02] font-semibold uppercase sm:text-6xl lg:text-[3.6rem] xl:text-[3.9rem]">
            <Words words={firstWords} offset={0} />
            <span className="text-violet">
              <Words words={secondWords} offset={firstWords.length} />
            </span>
          </h1>
          <p className="rise-in mt-5 max-w-xl text-base leading-7 text-ink-text sm:text-lg sm:leading-8" style={{ animationDelay: "0.4s" }}>{hero.subheadline}</p>
          <div className="rise-in mt-7" style={{ animationDelay: "0.55s" }}>
            <ActionLink className="w-full sm:w-auto" />
            <p className="mt-3 text-sm leading-6 text-ink-muted">{hero.note}</p>
          </div>
          <ul className="rise-in mt-7 flex flex-col gap-2 text-sm font-medium text-ink sm:flex-row sm:flex-wrap sm:gap-x-6" style={{ animationDelay: "0.7s" }}>
            {hero.facts.map((fact) => (
              <li key={fact} className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 shrink-0 text-violet" />
                {fact}
              </li>
            ))}
          </ul>
        </div>
        <LeadFlow />
      </Container>
    </section>
  );
}

// What the owner sees when someone fills the form. Built in HTML, not a screenshot.
// On a computer it sits inside a phone; on a phone it is a plain panel under the button.
function LeadFlow() {
  return (
    <figure className="ambient min-w-0 lg:justify-self-center">
      <div
        role="img"
        aria-label="Illustration: a new request arrives from the website, the customer gets a confirmation right away and the lead is saved."
        className="phone-float rounded-xl border border-line bg-pearl p-4 sm:p-5 lg:w-[19rem] lg:rounded-[2.6rem] lg:border-[10px] lg:border-ink lg:bg-[#eef0f5] lg:p-4 lg:pt-10 lg:shadow-[0_30px_60px_-30px_rgba(11,16,32,0.45)]"
      >
        <p className="hidden text-center text-[0.7rem] font-semibold tracking-wide text-ink-muted uppercase lg:block">Today</p>
        <ol className="space-y-3 lg:mt-3">
          <li className="lead-step rounded-lg bg-white p-3.5 shadow-sm" style={{ animationDelay: "0.6s" }}>
            <div className="flex items-center justify-between text-xs text-ink-muted">
              <span className="font-semibold text-violet">New request · your website</span>
              <span className="flex items-center gap-1.5">
                <span className="live-dot h-1.5 w-1.5 rounded-full bg-violet" />
                now
              </span>
            </div>
            <p className="mt-1.5 text-sm font-semibold text-ink">Ana R. wants a quote for Saturday</p>
            <p className="text-xs text-ink-muted">Phone and email saved</p>
          </li>
          <li className="lead-step ml-6 rounded-lg rounded-tr-sm bg-[#dcf8c6] p-3.5 text-sm text-[#1f2d1f] shadow-sm" style={{ animationDelay: "1.5s" }}>
            Hi Ana! Got your request. You&apos;ll hear from us today with the details.
            <span className="mt-1 block text-right text-[0.7rem] text-[#4b5b4b]">Sent automatically · WhatsApp</span>
          </li>
          <li className="lead-step flex items-center gap-2.5 rounded-lg bg-white p-3.5 text-sm text-ink shadow-sm" style={{ animationDelay: "2.4s" }}>
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-violet/10 text-violet">
              <CheckIcon className="h-3.5 w-3.5" />
            </span>
            Saved to your leads sheet
          </li>
          <li className="lead-step hidden items-center gap-2.5 rounded-lg bg-white p-3.5 text-sm text-ink shadow-sm sm:flex" style={{ animationDelay: "3.2s" }}>
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500" />
            Daily check: all flows working
          </li>
        </ol>
      </div>
      <figcaption className="mt-3 text-xs text-ink-muted lg:text-center">Illustration of what happens when someone fills your form.</figcaption>
    </figure>
  );
}
