export type ServiceIconName = "code" | "layout" | "rocket" | "briefcase" | "pen-tool" | "layers" | "mail" | "shield" | "wrench";
export type Service = {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconName;
  group: "web-development" | "traveltech";
  featured?: boolean;
};

export const services: Service[] = [
  {
    id: "api-integrations",
    title: "API & Supplier Integrations",
    description: "Connect your website or app to third-party APIs, booking providers, travel suppliers, and payment gateways like Stripe and Payzone.",
    icon: "layers",
    group: "web-development",
    featured: true,
  },
  {
    id: "web-applications",
    title: "Custom Web Development",
    description: "Build a responsive website, dashboard, or customer-facing web app with React and Next.js, with backend development where the project needs it.",
    icon: "code",
    group: "web-development",
    featured: true,
  },
  {
    id: "wordpress-maintenance",
    title: "WordPress Development & Maintenance",
    description: "Build or update Elementor pages, maintain WordPress themes and plugins, and check for compatibility issues after updates.",
    icon: "layout",
    group: "web-development",
    featured: true,
  },
  {
    id: "ai-automation",
    title: "AI Search & Workflow Automation",
    description: "Build a document assistant that can point readers to its sources, add semantic search to your catalog, or automate tasks between your app and other tools with n8n and webhooks.",
    icon: "code",
    group: "web-development",
  },
  {
    id: "figma-to-code",
    title: "Figma to React Development",
    description: "Turn your designs into responsive pages and reusable components, with accessible controls and layouts that work across screen sizes.",
    icon: "pen-tool",
    group: "web-development",
    featured: true,
  },
  {
    id: "multilingual-websites",
    title: "Multilingual Website Development",
    description: "Add language-specific pages and navigation using the translations you supply. I set up the content so your team can update each language.",
    icon: "layers",
    group: "web-development",
  },
  {
    id: "deployment-support",
    title: "Website Deployment Support",
    description: "Get help launching your site with GitHub and Vercel, from setting up previews to checking key pages and forms after release. Ask about support for your hosting setup.",
    icon: "rocket",
    group: "web-development",
  },
  {
    id: "backend-support",
    title: "Web App Maintenance & Support",
    description: "Get help with an existing codebase, from fixing React or PHP bugs to updating app features and troubleshooting backend issues.",
    icon: "wrench",
    group: "web-development",
    featured: true,
  },
  {
    id: "authentication",
    title: "User Sign-In & Automation",
    description: "Add sign-in and role-based access to your app, or connect tools through webhooks so updates can trigger the next step automatically.",
    icon: "shield",
    group: "web-development",
  },
  {
    id: "hotel-websites",
    title: "Hotel Website Design & Development",
    description: "Build or refresh your hotel website so guests can compare rooms, explore the property, and check availability from their phone.",
    icon: "layout",
    group: "traveltech",
  },
  {
    id: "booking-platforms",
    title: "Direct Booking & Reservation Systems",
    description: "Connect a compatible booking engine or build the booking steps your provider supports, from choosing dates and rooms to checking availability before checkout.",
    icon: "briefcase",
    group: "traveltech",
    featured: true,
  },
  {
    id: "website-performance",
    title: "Hotel Website Speed Optimization",
    description: "Find what slows down room pages and booking steps, then prioritize fixes for heavy imagery, slow scripts, or third-party widgets.",
    icon: "rocket",
    group: "traveltech",
    featured: true,
  },
];

export const featuredServiceIds = ["api-integrations", "web-applications", "wordpress-maintenance", "booking-platforms", "figma-to-code", "backend-support", "website-performance"];

export const processSteps = [
  { number: "01", title: "Define the scope", description: "Discuss your users, requirements, existing systems and the outcome each feature needs to support." },
  { number: "02", title: "Map the experience", description: "Review designs, responsive layouts, data requirements and the states users will encounter." },
  { number: "03", title: "Build and connect", description: "Implement interfaces and integrations in reviewable steps, with clear updates on progress and questions." },
  { number: "04", title: "Review and hand over", description: "Check key workflows and screen sizes, address issues and document the work for handover." },
] as const;
