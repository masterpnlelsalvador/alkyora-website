import type { Metadata } from "next";
import { LegalPage } from "@/components/templates/LegalPage";
import { termsOfUse } from "@/content/en/legal";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Terms of Use | Alkyora",
  description: "Alkyora builds websites and automations for small businesses.",
  path: "/terms",
});

export default function TermsPage() {
  return <LegalPage document={termsOfUse} />;
}
