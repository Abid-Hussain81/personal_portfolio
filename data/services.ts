import type { InquiryTopic } from "@/lib/companion-inquiry";
import type { ServiceLandingSlug } from "./service-landings";

export type ServiceIconName = "code" | "credit-card" | "layout" | "rocket" | "briefcase" | "pen-tool" | "layers" | "mail" | "shield" | "wrench";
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
    id: "web-applications",
    title: "SaaS MVP development",
    description: "Your prototype works in a demo. Can a customer sign up, pay and use it on their own?",
    deliverables: [
      "A two-week build for one agreed workflow",
      "Sign-in, a dashboard and saved data",
      "Stripe checkout for one plan",
    ],
    action: "See what fits in two weeks",
    slug: "saas-mvp-development",
    topic: "saas",
    icon: "code",
    group: "web-development",
    featured: true,
  },
  {
    id: "online-payments",
    title: "Online payment integration",
    description: "A customer paid, but the order still says pending. Should they try again?",
    deliverables: [
      "Stripe or Payzone checkout",
      "Payment checks before a retry",
      "Order updates even if the customer closes the tab",
    ],
    action: "Explore payment integration",
    slug: "payment-gateway-integration",
    topic: "payments",
    icon: "credit-card",
    group: "web-development",
    featured: true,
  },
  {
    id: "booking-platforms",
    title: "Booking & travel platforms",
    description: "Guests choose a room, then see a different price or lose their dates at checkout.",
    deliverables: [
      "Hotel search with live supplier availability",
      "Dates and guest counts carried into checkout",
      "A final rate check with alternatives if the room sells out",
    ],
    action: "Improve my booking flow",
    slug: "booking-engine-integration",
    topic: "traveltech",
    icon: "briefcase",
    group: "traveltech",
    featured: true,
  },
] satisfies (Service & { deliverables: string[]; action: string; slug: ServiceLandingSlug; topic: InquiryTopic })[];

export type FeaturedService = (typeof featuredServices)[number];

export const services: Service[] = [
  ...featuredServices,
  {
    id: "api-integrations",
    title: "API & Supplier Integrations",
    description: "When a supplier times out or returns an old price, I trace the request, fix how your app handles the response and give customers a way to retry.",
    icon: "layers",
    group: "web-development",
  },
  {
    id: "ai-automation",
    title: "AI chatbots for business",
    description: "If your team keeps answering the same questions, I can add a chatbot that cites your policies and passes unanswered questions to a person.",
    icon: "code",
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
    description: "Stuck with an unfinished feature or a recurring bug? I reproduce the issue, fix the affected code and add a test so your team can release the change with confidence.",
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
