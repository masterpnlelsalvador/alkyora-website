import type { Metadata } from "next";
import { Book } from "@/components/home/Book";
import { Builder } from "@/components/home/Builder";
import { Examples } from "@/components/home/Examples";
import { Guide } from "@/components/home/Guide";
import { Hero } from "@/components/home/Hero";
import { Benefits, LaunchCheck, TwoPieces } from "@/components/home/HowItWorks";
import { MotionRoot } from "@/components/home/MotionRoot";
import { Pricing } from "@/components/home/Pricing";
import { Questions } from "@/components/home/Questions";
import { Scenarios } from "@/components/home/Scenarios";
import { ToolsStrip } from "@/components/home/ToolsStrip";
import { homeSeo } from "@/content/en/home";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata(homeSeo);

// Rod's order: hero, problem, mechanism, benefits, proof, who, guide, offer, questions, close.
export default function HomePage() {
  return (
    <div className="home">
      <MotionRoot />
      <Hero />
      <ToolsStrip />
      <Scenarios />
      <TwoPieces />
      <LaunchCheck />
      <Benefits />
      <Examples />
      <Builder />
      <Guide />
      <Pricing />
      <Questions />
      <Book />
    </div>
  );
}
