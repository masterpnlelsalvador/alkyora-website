import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/templates/PlaceholderPage";
import { createMetadata } from "@/lib/seo";

const copy = "Future Alkyora case studies will document system builds, reviews, and workflow improvements with practical business context.";

// Not ready yet: kept out of search results.
export const metadata: Metadata = {
  ...createMetadata({ title: "Case Studies | Alkyora", description: copy, path: "/case-studies" }),
  robots: { index: false, follow: true },
};

export default function CaseStudiesPage() {
  return <PlaceholderPage title="Case Studies" copy={copy} />;
}
