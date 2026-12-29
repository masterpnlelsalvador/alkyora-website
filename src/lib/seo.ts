import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

type SeoInput = {
  title: string;
  description: string;
  path?: string;
};

export function createMetadata({ title, description, path = "" }: SeoInput): Metadata {
  const url = `${SITE_URL}${path}`;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    applicationName: "Alkyora",
    authors: [{ name: "Alkyora" }],
    creator: "Alkyora",
    publisher: "Alkyora",
    keywords: [
      "websites for small businesses",
      "n8n automations",
      "lead follow-up automation",
      "Alkyora SmartWeb",
      "Alkyora Automations",
    ],
    alternates: {
      canonical: url,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title,
      description,
      url,
      locale: "en_US",
      siteName: "Alkyora",
      type: "website",
      images: [
        {
          url: `${SITE_URL}/og/alkyora-og.svg`,
          width: 1200,
          height: 630,
          alt: "Alkyora: websites and n8n automations for small businesses",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/og/alkyora-og.svg`],
    },
  };
}
