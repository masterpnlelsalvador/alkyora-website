import type { Metadata } from "next";
import { Book } from "@/components/home/Book";
import { LaunchCheck, TwoPieces } from "@/components/home/HowItWorks";
import { MotionRoot } from "@/components/home/MotionRoot";
import { PageIntro } from "@/components/home/PageIntro";
import { Pricing } from "@/components/home/Pricing";
import { servicesPage } from "@/content/en/home";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Services and prices | Alkyora",
  description:
    "Alkyora SmartWeb from $650, Alkyora Automations from $800, a complete system from $2,200 and optional monitoring from $90 a month.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div className="home">
      <MotionRoot />
      <PageIntro eyebrow={servicesPage.eyebrow} title={servicesPage.title} intro={servicesPage.intro} actionHref="#book" />
      <Pricing showHeading={false} actionHref="#book" />
      <TwoPieces />
      <LaunchCheck />
      <Book />
    </div>
  );
}
