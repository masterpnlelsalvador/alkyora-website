import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { delay } from "@/components/home/motion";
import { ArrowIcon } from "@/components/home/icons";
import { builder } from "@/content/en/home";

export function Builder() {
  return (
    <section id="about" className="bg-white py-12 sm:py-24">
      <Container className="grid gap-8 md:grid-cols-[17rem_1fr] md:items-start md:gap-12 lg:grid-cols-[22rem_1fr] lg:gap-16">
        <Image
          data-reveal
          src="/assets/diego-rivas.jpg"
          alt="Diego Rivas, founder of Alkyora"
          width={1024}
          height={1024}
          sizes="(min-width: 1024px) 22rem, (min-width: 768px) 17rem, 12rem"
          className="h-auto w-32 rounded-xl md:w-full"
        />
        <div className="min-w-0" data-reveal style={delay(120)}>
          <p className="text-sm font-semibold text-violet">{builder.eyebrow}</p>
          <h2 className="mt-3 text-[2rem] leading-[1.05] font-semibold uppercase sm:text-5xl">{builder.title}</h2>
          <div className="mt-5 max-w-2xl space-y-4 text-base leading-7 sm:text-lg sm:leading-8">
            {builder.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl className="mt-8 grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
            {builder.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-display text-xl font-semibold text-ink">{fact.label}</dt>
                <dd className="mt-1 text-sm leading-6 text-ink-muted">{fact.text}</dd>
              </div>
            ))}
          </dl>
          <Link
            href={builder.link.href}
            className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-violet underline underline-offset-4 hover:text-[#5b21b6]"
          >
            {builder.link.label}
            <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
