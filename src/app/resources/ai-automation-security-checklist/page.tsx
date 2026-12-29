import type { Metadata } from "next";
import { MotionRoot } from "@/components/home/MotionRoot";
import { PageIntro } from "@/components/home/PageIntro";
import { LeadMagnetSection } from "@/components/sections/LeadMagnetSection";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "AI Automation Security Checklist | Alkyora",
  description: "Download a practical checklist to review AI-powered workflows, webhooks, forms, and automations before they go live.",
  path: "/resources/ai-automation-security-checklist",
});

export default function ChecklistPage() {
  return (
    <div className="home">
      <MotionRoot />
      <PageIntro
        eyebrow="Free checklist"
        title="AI Automation Security Checklist"
        intro="The questions I go through before an automation goes live: what data it moves, who can run it, and what happens when a step fails. Use it on your own workflows."
        showAction={false}
      />
      <LeadMagnetSection />
    </div>
  );
}
