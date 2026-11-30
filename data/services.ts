export type ServiceIconName = "code" | "layout" | "rocket" | "briefcase" | "pen-tool" | "layers" | "mail" | "shield" | "wrench";
export type Service = { id: string; title: string; description: string; icon: ServiceIconName; featured?: boolean; };
export const services: Service[] = [
  { id: "web-applications", title: "Hotel Website Development", description: "Build a modern, mobile-friendly website that showcases your rooms, amenities and what makes your property worth visiting.", icon: "code", featured: true },
  { id: "booking-platforms", title: "Direct Booking Solutions", description: "Make it easy for guests to check dates, compare rooms and book directly on your site, with clear guidance if availability changes.", icon: "briefcase", featured: true },
  { id: "api-integrations", title: "Booking System Integration", description: "Connect your website to compatible reservation and availability services so guests can see room details and check availability.", icon: "layers", featured: true },
  { id: "figma-to-code", title: "Hotel Website Redesign", description: "Refresh an existing site with clearer room pages, a better mobile experience and an easier path to booking.", icon: "pen-tool", featured: true },
  { id: "backend-support", title: "Website Maintenance & Support", description: "Fix website and booking issues, update existing pages and help keep your site running reliably.", icon: "wrench", featured: true },
  { id: "website-performance", title: "Hotel Website Speed Optimization", description: "Find and fix what slows down your site, from heavy room photos to asset delivery, so pages load faster for guests on mobile.", icon: "rocket", featured: true },
  { id: "authentication", title: "Authentication & Connected Workflows", description: "Implement sign-in and access flows with Clerk and JWT, and connect workflows using webhooks and automation tools.", icon: "shield" },
  { id: "wordpress-maintenance", title: "WordPress & Website Maintenance", description: "Build and maintain WordPress and Elementor pages, update themes and plugins, check compatibility and fix existing website issues.", icon: "layout" },
];
export const featuredServiceIds = ["web-applications", "booking-platforms", "api-integrations", "figma-to-code", "backend-support", "website-performance"];
export const processSteps = [
  { number: "01", title: "Define the scope", description: "Discuss your users, requirements, existing systems and the outcome each feature needs to support." },
  { number: "02", title: "Map the experience", description: "Review designs, responsive layouts, data requirements and the states users will encounter." },
  { number: "03", title: "Build and connect", description: "Implement interfaces and integrations in reviewable steps, with clear updates on progress and questions." },
  { number: "04", title: "Review and hand over", description: "Check key workflows and screen sizes, address issues and document the work for handover." },
] as const;
