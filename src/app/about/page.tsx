import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ActionLink } from "@/components/home/ActionLink";
import { CheckIcon } from "@/components/home/icons";
import { delay } from "@/components/home/motion";
import { MotionRoot } from "@/components/home/MotionRoot";
import { about } from "@/content/en/about";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "About Diego Rivas | Alkyora",
  description:
    "I'm Diego Rivas. I build websites and n8n automations for small businesses from El Salvador, in English, Spanish and Italian.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="home">
      <MotionRoot />
      <section className="bg-white py-12 sm:py-20">
        <Container className="grid gap-10 md:grid-cols-[1fr_17rem] md:gap-12 lg:grid-cols-[1fr_22rem] lg:gap-16">
          <div className="min-w-0">
            <p className="rise-in text-sm font-semibold text-violet">{about.eyebrow}</p>
            <h1 className="rise-in mt-3 text-[2.2rem] leading-[1.05] font-semibold uppercase sm:text-5xl" style={{ animationDelay: "0.1s" }}>
              {about.headline}
            </h1>
            <div className="mt-6 max-w-2xl space-y-5 text-base leading-7 sm:text-lg sm:leading-8">
              {about.paragraphs.map((paragraph, index) => (
                <p key={paragraph} data-reveal style={delay(index * 80)}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <Image
            src="/assets/diego-rivas.jpg"
            alt="Diego Rivas, founder of Alkyora"
            width={1024}
            height={1024}
            sizes="(min-width: 1024px) 22rem, (min-width: 768px) 17rem, 12rem"
            preload
            className="rise-in row-start-1 h-auto w-40 rounded-xl md:row-start-auto md:w-full"
            style={{ animationDelay: "0.2s" }}
          />
        </Container>
      </section>

      <section className="bg-pearl py-12 sm:py-20">
        <Container>
          <h2 data-reveal className="text-[2rem] leading-[1.05] font-semibold uppercase sm:text-5xl">
            {about.expectationsTitle}
          </h2>
          <ul className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2">
            {about.expectations.map((item, index) => (
              <li key={item.label} data-reveal style={delay(index * 100)} className="flex gap-4">
                <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-violet/10 text-violet">
                  <CheckIcon className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h3 className="text-2xl leading-tight font-semibold">{item.label.replace(/:$/, "")}</h3>
                  <p className="mt-1 leading-7">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p data-reveal className="mt-10 max-w-2xl text-sm leading-6 text-ink-muted">
            {about.disclaimer}
          </p>
          <div data-reveal className="mt-8">
            <ActionLink className="w-full sm:w-auto" />
          </div>
        </Container>
      </section>
    </div>
  );
}
