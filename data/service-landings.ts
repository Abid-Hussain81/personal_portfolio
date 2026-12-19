import { featuredServices } from "./services";

export const serviceLandings = [
  {
    slug: "saas-mvp-development",
    title: "SaaS MVP development in two weeks",
    shortLabel: "SaaS MVP development",
  },
  {
    slug: "payment-gateway-integration",
    title: "Online payment gateway integration",
    shortLabel: "Online payment integration",
  },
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
  ...featuredServices.map(service => ({ href: `/services/${service.slug}`, label: service.title })),
  { href: "/services/api-integration", label: "API & Supplier Integrations" },
  { href: "/services#ai-automation", label: "AI Chatbots for Business" },
  { href: "/services#search-automation", label: "AI Search & Workflow Automation" },
  { href: "/services#multilingual-websites", label: "Multilingual Websites" },
  { href: "/services#deployment-support", label: "Website Deployment" },
  ...serviceLandings.filter(page => !featuredServices.some(service => service.slug === page.slug)).map(service => ({
    href: `/services/${service.slug}`,
    label: service.shortLabel,
  })),
];
