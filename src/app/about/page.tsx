import type { Metadata } from "next";
import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { about } from "@/content/en/about";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "About Diego Rivas | Alkyora",
  description: "Learn about Alkyora, an AI systems studio helping businesses move from AI experiments to secure, reliable systems.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <section className="py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:gap-x-16">
          <div className="lg:col-start-1">
            <Badge>{about.eyebrow}</Badge>
            <h1 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">{about.headline}</h1>
          </div>

          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <Image
              src="/assets/diego-rivas.jpg"
              alt="Diego Rivas"
              width={1024}
              height={1024}
              sizes="(min-width: 1024px) 24rem, 16rem"
              loading="eager"
              className="h-auto w-full max-w-64 rounded-lg border border-white/10 lg:max-w-sm"
            />
          </div>

          <div className="lg:col-start-1">
            <div className="space-y-6 text-lg leading-8 text-slate-300">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <h2 className="mt-12 text-2xl font-semibold text-white">{about.expectationsTitle}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {about.expectations.map((item) => (
                <li key={item.label} className="rounded-lg border border-white/10 bg-white/[0.035] px-4 py-3 text-sm leading-6 text-slate-300">
                  <strong className="font-semibold text-white">{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>

            <p className="mt-8 leading-7 text-slate-300">
              <strong className="font-semibold text-white">Training:</strong> {about.training}
            </p>
            <p className="mt-6 rounded-lg border border-white/10 bg-white/[0.035] p-5 text-sm leading-7 text-muted">{about.disclaimer}</p>
            <Button href="/contact" className="mt-8">
              {about.button}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
