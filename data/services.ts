export type ServiceIconName = "code" | "layout" | "rocket" | "briefcase" | "pen-tool" | "layers" | "mail" | "shield" | "wrench";
export type Service = {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconName;
  group: "web-development" | "traveltech";
  featured?: boolean;
};

export const featuredServices = [
  {
    id: "booking-platforms",
    title: "Booking & travel platforms",
    description: "For travel agencies and tour operators taking bookings on their own sites.",
    deliverables: [
      "Hotel search by dates and guests",
      "Live availability from suppliers such as TravelgateX",
      "A final price and availability check before checkout",
    ],
    action: "Discuss a booking platform",
    icon: "briefcase",
    group: "traveltech",
    featured: true,
  },
  {
    id: "web-applications",
    title: "SaaS MVP development",
    description: "For founders ready to turn a prototype into a paid product.",
    deliverables: [
      "A responsive Next.js dashboard built from Figma",
      "Clerk sign-in and user data in Postgres",
      "Stripe payments or subscriptions",
    ],
    action: "Plan your SaaS MVP",
    icon: "code",
    group: "web-development",
    featured: true,
  },
  {
    id: "ai-automation",
    title: "AI chatbots for business",
    description: "For teams that answer the same customer questions every day.",
    deliverables: [
      "Answers based on your website or PDFs",
      "Links to sources and a way to reach your team",
      "A chat widget that collects leads for follow-up",
    ],
    action: "Discuss a chatbot",
    icon: "code",
    group: "web-development",
    featured: true,
  },
] satisfies (Service & { deliverables: string[]; action: string })[];

export type FeaturedService = (typeof featuredServices)[number];

export const services: Service[] = [
  ...featuredServices,
  {
    id: "api-integrations",
    title: "API & Supplier Integrations",
    description: "Connect your website or app to third-party APIs, booking providers, travel suppliers, and payment gateways like Stripe and Payzone.",
    icon: "layers",
    group: "web-development",
  },
  {
    id: "wordpress-maintenance",
    title: "WordPress Development & Maintenance",
    description: "Build or update Elementor pages, maintain WordPress themes and plugins, and check for compatibility issues after updates.",
    icon: "layout",
    group: "web-development",
  },
  {
    id: "search-automation",
    title: "AI Search & Workflow Automation",
    description: "Add semantic search to a product catalog or connect your app to other tools with n8n and webhooks.",
    icon: "code",
    group: "web-development",
  },
  {
    id: "figma-to-code",
    title: "Figma to React Development",
    description: "Turn your designs into responsive pages and reusable components, with accessible controls and layouts that work across screen sizes.",
    icon: "pen-tool",
    group: "web-development",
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
    id: "website-performance",
    title: "Hotel Website Speed Optimization",
    description: "Find what slows down room pages and booking steps, then prioritize fixes for heavy imagery, slow scripts, or third-party widgets.",
    icon: "rocket",
    group: "traveltech",
  },
];

export const featuredServiceIds = featuredServices.map(service => service.id);

export const processSteps = [
  { number: "01", title: "Define the scope", description: "Discuss your users, requirements, existing systems and the outcome each feature needs to support." },
  { number: "02", title: "Map the experience", description: "Review designs, responsive layouts, data requirements and the states users will encounter." },
  { number: "03", title: "Build and connect", description: "Implement interfaces and integrations in reviewable steps, with clear updates on progress and questions." },
  { number: "04", title: "Review and hand over", description: "Check key workflows and screen sizes, address issues and document the work for handover." },
] as const;
