import { Container } from "@/components/ui/Container";
import { ArrowIcon, CheckIcon } from "@/components/home/icons";
import { benefits, launchCheck, twoPieces } from "@/content/en/home";

// The mechanism, explained once: two pieces that work as one system, and the check every system passes.
export function TwoPieces() {
  return (
    <section id="how-it-works" className="bg-white py-12 sm:py-24">
      <Container>
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-violet">{twoPieces.eyebrow}</p>
          <h2 className="mt-3 text-[2rem] leading-[1.05] font-semibold uppercase sm:text-5xl">{twoPieces.title}</h2>
          <p className="mt-4 text-base leading-7 sm:text-lg sm:leading-8">{twoPieces.intro}</p>
        </div>

        <ol className="mt-8 grid gap-2 sm:mt-10 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch lg:gap-4">
          {twoPieces.steps.map((step, index) => (
            <li key={step.label} className="contents">
              <div className={`rounded-xl p-5 sm:p-6 ${index === 2 ? "bg-ink text-white" : "border border-line bg-white"}`}>
                <p className={`text-sm font-semibold ${index === 2 ? "text-violet-200" : "text-ink-muted"}`}>{step.label}</p>
                <p className={`font-display mt-1 text-3xl font-semibold uppercase sm:text-4xl ${index === 2 ? "text-white" : "text-violet"}`}>{step.verb}</p>
                <p className={`mt-3 leading-7 ${index === 2 ? "text-slate-200" : ""}`}>{step.copy}</p>
              </div>
              {index < twoPieces.steps.length - 1 ? (
                <span aria-hidden="true" className="grid place-items-center text-ink-muted">
                  <ArrowIcon className="h-5 w-5 rotate-90 lg:h-6 lg:w-6 lg:rotate-0" />
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function LaunchCheck() {
  return (
    <section id="launch-check" className="bg-ink py-12 text-slate-200 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-sm font-semibold text-violet-300">{launchCheck.eyebrow}</p>
          <h2 className="mt-3 text-[2rem] leading-[1.05] font-semibold text-white uppercase sm:text-5xl">{launchCheck.title}</h2>
          <p className="mt-4 text-base leading-7 sm:text-lg sm:leading-8">{launchCheck.intro}</p>
        </div>
        <ol className="grid gap-x-10 sm:grid-cols-2">
          {launchCheck.points.map((point, index) => (
            <li key={point.name} className="flex gap-4 border-t border-white/12 py-3.5 sm:py-5">
              <span className="font-display w-8 shrink-0 text-2xl font-semibold text-violet-300">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-xl font-semibold text-white">
                  {point.name}
                </h3>
                <p className="mt-1 text-[0.95rem] leading-6 text-slate-300 sm:text-base sm:leading-7">{point.question}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function Benefits() {
  return (
    <section className="bg-white py-12 sm:py-20">
      <Container>
        <h2 className="text-[2rem] leading-[1.05] font-semibold uppercase sm:text-5xl">{benefits.title}</h2>
        <ul className="mt-8 grid gap-x-12 gap-y-7 md:grid-cols-2">
          {benefits.items.map((item) => (
            <li key={item.title} className="flex gap-4">
              <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-violet/10 text-violet">
                <CheckIcon className="h-4.5 w-4.5" />
              </span>
              <div>
                <h3 className="text-2xl leading-tight font-semibold">{item.title}</h3>
                <p className="mt-1 leading-7">{item.copy}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
