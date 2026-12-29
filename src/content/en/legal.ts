// Privacy Policy and Terms of Use.
// DRAFT: a lawyer has to review both. Anything in square brackets is still pending
// and the page must not be published with it.
import { privacyEmail } from "@/lib/constants";

export type LegalDocument = {
  title: string;
  sections: {
    title: string;
    items?: { label: string; text: string }[];
    paragraphs?: string[];
  }[];
};

export const privacyPolicy: LegalDocument = {
  title: "Privacy Policy",
  sections: [
    {
      title: "Who we are",
      paragraphs: [`Alkyora is run by Diego Rivas from El Salvador. For anything about your data, write to ${privacyEmail}.`],
    },
    {
      title: "What we collect",
      items: [
        {
          label: "Contact form:",
          text: "your name, email, company or project name, what you are building, what you need help with, timeline, budget range and message.",
        },
        {
          label: "Free Mini Review:",
          text: "your name, email, project name, what you built, the link you want reviewed, what you want us to look at, whether it is live and any message.",
        },
        { label: "Checklist download:", text: "your name, email and project type." },
        { label: "Law firm page:", text: "your name, work email, firm website and any note you add." },
      ],
      paragraphs: ["Please don't send passwords, client files, or information about your clients' cases through these forms."],
    },
    {
      title: "Why we use it",
      paragraphs: ["We use these details to answer your request and follow up on it. We don't add you to a mailing list unless you ask us to."],
    },
    {
      title: "Who receives it",
      paragraphs: [
        "Our hosting provider (Vercel) runs the website. Requests go to our own automation server, located in [UNITED STATES], and to our email provider (Google Workspace). They process the data so that we can run the service. Diego Rivas reads your request from El Salvador.",
        "We don't sell your personal information, and we don't share it for other companies' advertising.",
      ],
    },
    {
      title: "How long we keep it",
      paragraphs: [
        "We keep your request for 12 months after our last contact, then delete it. If you become a client, we keep contracts and invoices for as long as the law requires.",
      ],
    },
    {
      title: "Cookies and analytics",
      paragraphs: [
        "This site does not use tracking cookies or third-party analytics. Our hosting provider keeps technical logs, such as IP address and time of visit, to run and protect the site. Because we don't track visitors across other sites, we don't respond differently to Do Not Track signals.",
      ],
    },
    {
      title: "Your choices",
      paragraphs: [
        `You can ask us what we hold about you, and ask us to correct it, delete it or stop using it. Write to ${privacyEmail}. We may ask you to confirm your identity from the same email address. We reply within [30 DAYS]. Depending on where you live, the law may give you additional rights.`,
      ],
    },
    {
      title: "Example websites",
      paragraphs: [
        "Our example sites show fictional businesses and have their own privacy notice. If you test one, your details reach Alkyora for the demo only.",
      ],
    },
    {
      title: "Children",
      paragraphs: ["This site is for businesses. It is not directed to children under 13."],
    },
    {
      title: "Changes",
      paragraphs: ["If we change this policy, we update the date above."],
    },
  ],
};

export const termsOfUse: LegalDocument = {
  title: "Terms of Use",
  sections: [
    {
      title: "What Alkyora offers",
      paragraphs: [
        "Alkyora builds websites and automations and reviews AI-powered systems. A free review is a short, informational look at your website or workflow. It has no cost and does not oblige you to hire us.",
      ],
    },
    {
      title: "What this is not",
      paragraphs: [
        "We provide practical implementation guidance. We are not a law firm, and nothing here is legal advice. Our work does not replace formal legal, compliance or penetration testing services.",
      ],
    },
    {
      title: "Using this site",
      paragraphs: [
        "The content is informational and does not promise a specific result for your business. Please don't use our forms to send unlawful content, malware, or other people's confidential information.",
      ],
    },
    {
      title: "Examples and demos",
      paragraphs: ["Our example websites show fictional businesses. They are not clients or case studies."],
    },
    {
      title: "Prices",
      paragraphs: [
        "Prices on this site are for reference. We confirm the scope, price and dates in writing before any work starts. That written agreement governs the project.",
      ],
    },
    {
      title: "Intellectual property",
      paragraphs: [
        "The text, design and review framework on this site belong to Alkyora. Please don't reproduce them without permission. Who owns the work we deliver to a client is set out in that client's agreement.",
      ],
    },
    {
      title: "Liability",
      paragraphs: ["[FOR THE LAWYER TO WRITE]"],
    },
    {
      title: "Governing law",
      paragraphs: ["[FOR THE LAWYER TO DECIDE]"],
    },
    {
      title: "Contact",
      paragraphs: [`Questions about these terms: ${privacyEmail}.`],
    },
  ],
};
