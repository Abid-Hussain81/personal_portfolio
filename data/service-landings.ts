export const serviceLandings = [
  {
    slug: "hotel-website-design",
    title: "Custom Hotel Website Design",
    shortLabel: "Hotel Website Design",
  },
  {
    slug: "booking-engine-integration",
    title: "Hotel Booking Engine Integration",
    shortLabel: "Booking Engine Integration",
  },
  {
    slug: "hotel-website-speed-optimization",
    title: "Hotel Website Speed Optimization",
    shortLabel: "Hotel Website Speed Optimization",
  },
] as const;

export type ServiceLanding = (typeof serviceLandings)[number];
export type ServiceLandingSlug = ServiceLanding["slug"];

export const serviceNavigationLinks = [
  { href: "/services/api-integration", label: "API & Supplier Integrations" },
  { href: "/services#web-applications", label: "Custom Web Development" },
  { href: "/services#wordpress-maintenance", label: "WordPress Development & Maintenance" },
  { href: "/services#ai-automation", label: "AI Search & Workflow Automation" },
  { href: "/services#multilingual-websites", label: "Multilingual Websites" },
  { href: "/services#deployment-support", label: "Website Deployment" },
  ...serviceLandings.map(service => ({
    href: `/services/${service.slug}`,
    label: service.shortLabel,
  })),
];
