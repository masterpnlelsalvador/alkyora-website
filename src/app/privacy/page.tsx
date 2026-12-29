import type { Metadata } from "next";
import { LegalPage } from "@/components/templates/LegalPage";
import { privacyPolicy } from "@/content/en/legal";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy | Alkyora",
  description: "We use these details to answer your request and follow up on it.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return <LegalPage document={privacyPolicy} />;
}
