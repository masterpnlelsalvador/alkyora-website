import { SITE_URL } from "@/lib/constants";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Alkyora",
    url: SITE_URL,
    slogan: "Your website brings customers in. Your system won't let them slip away.",
    description:
      "Websites and n8n automations for small businesses, checked on 8 points before launch. Built by Diego Rivas in El Salvador.",
    areaServed: "Global",
    serviceType: [
      "Websites and landing pages",
      "n8n and AI automations",
      "Automation monitoring",
    ],
  };
}

export function serviceSchema(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: {
      "@type": "ProfessionalService",
      name: "Alkyora",
      url: SITE_URL,
    },
    url: `${SITE_URL}${path}`,
  };
}
