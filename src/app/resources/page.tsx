import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/home/icons";
import { MotionRoot } from "@/components/home/MotionRoot";
import { PageIntro } from "@/components/home/PageIntro";
import { Container } from "@/components/ui/Container";
import { resources } from "@/content/en/resources";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Resources | Alkyora",
  description: "Free resources to check your automations and website before they go live.",
  path: "/resources",
});

export default function ResourcesPage() {
  return (
    <div className="home">
      <MotionRoot />
      <PageIntro eyebrow="Resources" title="Free resources" intro="Tools you can use on your own, before you hire anyone." showAction={false} />
      <section className="bg-pearl py-12 sm:py-20">
        <Container>
          <ul className="grid max-w-2xl gap-4">
            {resources.map((resource) => (
              <li key={resource.href} data-reveal>
                <Link
                  href={resource.href}
                  className="group block rounded-xl border border-line bg-white p-5 transition hover:border-violet sm:p-7"
                >
                  <h2 className="text-2xl leading-tight font-semibold uppercase">{resource.title}</h2>
                  <p className="mt-2 leading-7">{resource.description}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-violet">
                    Get it free
                    <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </div>
  );
}
