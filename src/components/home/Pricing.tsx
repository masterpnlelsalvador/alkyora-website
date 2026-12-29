import { Container } from "@/components/ui/Container";
import { delay } from "@/components/home/motion";
import { ActionLink } from "@/components/home/ActionLink";
import { CheckIcon } from "@/components/home/icons";
import { plans } from "@/content/en/home";

export function Pricing({ showHeading = true, actionHref }: { showHeading?: boolean; actionHref?: string }) {
  return (
    <section id="prices" className="bg-white py-12 sm:py-24">
      <Container>
        {showHeading ? (
        <div className="max-w-2xl" data-reveal>
          <p className="text-sm font-semibold text-violet">{plans.eyebrow}</p>
          <h2 className="mt-3 text-[2rem] leading-[1.05] font-semibold uppercase sm:text-5xl">{plans.title}</h2>
          <p className="mt-4 text-base leading-7 sm:text-lg sm:leading-8">{plans.intro}</p>
        </div>
        ) : (
          <p className="max-w-2xl text-base leading-7 text-ink-muted" data-reveal>
            {plans.intro}
          </p>
        )}

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {plans.builds.map((plan, index) => (
            <article key={plan.name} id={plan.id} data-reveal style={delay(index * 150)} className="flex min-w-0 scroll-mt-24 flex-col rounded-xl border border-line p-5 sm:p-8">
              <p className="text-sm font-semibold text-ink-muted">{plan.kind}</p>
              <h3 className="mt-1 text-3xl font-semibold">{plan.name}</h3>
              <p className="font-display mt-3 text-4xl font-semibold text-violet">{plan.price}</p>
              <p className="mt-3 leading-7">{plan.pitch}</p>
              <p className="mt-3 text-sm leading-6 text-ink-muted">
                <span className="font-semibold text-ink">Best for:</span> {plan.bestFor}
              </p>
              <IncludedList items={plan.includes} className="mt-5 hidden sm:block" />
              <details className="group mt-5 border-t border-line pt-3 sm:hidden">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between text-sm font-semibold text-ink">
                  What&apos;s included
                  <span aria-hidden="true" className="text-xl text-violet transition group-open:rotate-45">+</span>
                </summary>
                <IncludedList items={plan.includes} className="mt-2 pb-2" />
              </details>
              <details className="group border-t border-line pt-3 sm:mt-6 sm:pt-4">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between text-sm font-semibold text-ink">
                  Not included
                  <span aria-hidden="true" className="text-xl text-violet transition group-open:rotate-45">+</span>
                </summary>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6 text-ink-muted">
                  {plan.excludes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </details>
            </article>
          ))}
        </div>

        <div id={plans.complete.id} data-reveal className="mt-5 grid scroll-mt-24 gap-5 rounded-xl bg-ink p-6 text-slate-200 sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h3 className="text-3xl font-semibold text-white">{plans.complete.name}</h3>
            <p className="mt-2 max-w-2xl leading-7">{plans.complete.pitch}</p>
          </div>
          <p className="font-display text-4xl font-semibold whitespace-nowrap text-white">{plans.complete.price}</p>
        </div>

        <div id={plans.monitoring.id} className="mt-14 scroll-mt-24" data-reveal>
          <h3 className="text-2xl font-semibold sm:text-3xl">{plans.monitoring.title}</h3>
          <p className="mt-2 max-w-2xl leading-7">{plans.monitoring.intro}</p>
          <ul className="mt-6 border-t border-line">
            {plans.monitoring.tiers.map((tier, index) => (
              <li
                key={tier.name}
                data-reveal
                style={delay(index * 100)}
                className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 border-b border-line py-4 sm:grid-cols-[9rem_7rem_1fr] sm:items-baseline sm:gap-x-6 lg:grid-cols-[9rem_7rem_12rem_14rem_1fr]"
              >
                <span className="font-display text-xl font-semibold text-ink">{tier.name}</span>
                <span className="font-semibold text-violet">{tier.price}</span>
                <span className="col-span-2 text-sm text-ink-muted sm:col-span-1 sm:col-start-3 lg:hidden">
                  {tier.flows} · {tier.reply}
                </span>
                <span className="hidden text-sm text-ink-muted lg:block">{tier.flows}</span>
                <span className="hidden text-sm text-ink-muted lg:block">{tier.reply}</span>
                <span className="col-span-2 text-sm leading-6 sm:col-span-1 sm:col-start-3 lg:col-start-auto">{tier.extra}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-6 text-ink-muted">{plans.monitoring.note}</p>
        </div>

        <div className="mt-10">
          <ActionLink href={actionHref} className="w-full sm:w-auto" />
        </div>
      </Container>
    </section>
  );
}

function IncludedList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2.5 ${className ?? ""}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-6">
          <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-violet" />
          {item}
        </li>
      ))}
    </ul>
  );
}
