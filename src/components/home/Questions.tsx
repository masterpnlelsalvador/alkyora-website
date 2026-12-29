import { Container } from "@/components/ui/Container";
import { questions } from "@/content/en/home";

export function Questions() {
  return (
    <section id="questions" className="bg-pearl py-12 sm:py-24">
      <Container className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div data-reveal>
          <p className="text-sm font-semibold text-violet">{questions.eyebrow}</p>
          <h2 className="mt-3 text-[2rem] leading-[1.05] font-semibold uppercase sm:text-5xl">{questions.title}</h2>
        </div>
        <div data-reveal className="min-w-0 border-t border-line">
          {questions.items.map((item) => (
            <details key={item.question} className="group border-b border-line">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold text-ink">
                {item.question}
                <span aria-hidden="true" className="text-2xl text-violet transition group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-2xl pb-5 leading-7">{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
