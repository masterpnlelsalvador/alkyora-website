import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  // Old pages that sold the previous offer. Permanent, so search engines move to the new pages.
  async redirects() {
    return [
      { source: "/services/smartweb-build", destination: "/services#smartweb", permanent: true },
      { source: "/services/ai-system-review", destination: "/services#automations", permanent: true },
      { source: "/services/automation-guardrails", destination: "/services#automations", permanent: true },
      { source: "/free-mini-review", destination: "/contact", permanent: true },
      { source: "/tools/ai-system-risk-scanner", destination: "/#which-one", permanent: true },
      { source: "/pricing", destination: "/#prices", permanent: true },
      { source: "/case-studies", destination: "/#examples", permanent: true },
      { source: "/security-lab", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
