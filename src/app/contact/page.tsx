import type { Metadata } from "next";
import { Book } from "@/components/home/Book";
import { MotionRoot } from "@/components/home/MotionRoot";
import { contactPage } from "@/content/en/home";
import { contactEmail } from "@/lib/constants";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Book a free diagnosis | Alkyora",
  description: "Tell me what's happening with your website or automation. I'll reply by email with where to start. Free and no commitment.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="home">
      <MotionRoot />
      <Book asPageTitle>
        <p className="mt-8 text-sm text-slate-300">
          {contactPage.emailLabel}{" "}
          <a href={`mailto:${contactEmail}`} className="font-semibold text-white underline underline-offset-4 hover:text-violet-200">
            {contactEmail}
          </a>
          <span className="block text-slate-400">{contactPage.emailNote}</span>
        </p>
      </Book>
    </div>
  );
}
