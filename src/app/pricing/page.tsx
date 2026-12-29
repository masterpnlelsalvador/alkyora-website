import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/templates/PlaceholderPage";
import { createMetadata } from "@/lib/seo";

const copy = "Future pricing will package system reviews, SmartWeb builds, and automation guardrail engagements clearly.";

// Not ready yet: kept out of search results.
export const metadata: Metadata = {
  ...createMetadata({ title: "Pricing | Alkyora", description: copy, path: "/pricing" }),
  robots: { index: false, follow: true },
};

export default function PricingPage() {
  return <PlaceholderPage title="Pricing" copy={copy} />;
}
