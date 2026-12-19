export type ProjectCategory =
  | "React"
  | "Next.js"
  | "Landing Pages"
  | "Frontend"
  | "Personal Projects";

export type Project = {
  published?: boolean;
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  imageAlt: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  categories: ProjectCategory[];
};

export const projectCategories: Array<ProjectCategory | "All"> = [
  "All",
  "React",
  "Next.js",
  "Landing Pages",
  "Frontend",
  "Personal Projects",
];

// Supplied examples remain unpublished until verified and permitted.
const projectDrafts: Project[] = [
  {
    id: "devfolio-pro",
    title: "DevFolio Pro",
    description:
      "A premium developer portfolio template with dark mode, animations, and CMS-ready structure.",
    longDescription:
      "Built with Next.js App Router and Tailwind CSS, featuring smooth Framer Motion animations, SEO optimization, and a config-driven content system for easy updates.",
    image: "/projects/devfolio-pro.svg",
    imageAlt: "DevFolio Pro portfolio website preview",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://example.com/devfolio-pro",
    githubUrl: "https://github.com/Abid-Hussain81/devfolio-pro",
    featured: true,
    categories: ["Next.js", "Frontend", "Personal Projects"],
  },
  {
    id: "saas-landing",
    title: "SaaS Launch Landing Page",
    description:
      "High-converting SaaS landing page with pricing tiers, feature highlights, and animated hero section.",
    longDescription:
      "Designed and developed from Figma mockups with focus on conversion optimization, responsive layouts, and fast load times.",
    image: "/projects/saas-landing.svg",
    imageAlt: "SaaS landing page preview",
    techStack: ["React", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://example.com/saas-landing",
    githubUrl: "https://github.com/Abid-Hussain81/saas-landing",
    featured: true,
    categories: ["React", "Landing Pages", "Frontend"],
  },
  {
    id: "ecommerce-ui",
    title: "E-Commerce UI Kit",
    description:
      "Modern e-commerce storefront UI with product grid, cart drawer, and checkout flow components.",
    image: "/projects/ecommerce-ui.svg",
    imageAlt: "E-commerce UI kit preview",
    techStack: ["React", "CSS3", "JavaScript"],
    liveUrl: "https://example.com/ecommerce-ui",
    githubUrl: "https://github.com/Abid-Hussain81/ecommerce-ui",
    featured: true,
    categories: ["React", "Frontend"],
  },
  {
    id: "agency-website",
    title: "Creative Agency Website",
    description:
      "Full agency website with services showcase, team section, case studies, and contact form.",
    image: "/projects/agency-website.svg",
    imageAlt: "Creative agency website preview",
    techStack: ["Next.js", "Tailwind CSS", "TypeScript"],
    liveUrl: "https://example.com/agency-website",
    githubUrl: "https://github.com/Abid-Hussain81/agency-website",
    featured: true,
    categories: ["Next.js", "Frontend"],
  },
  {
    id: "auth-dashboard",
    title: "Auth Dashboard",
    description:
      "User dashboard with Firebase authentication, protected routes, and profile management.",
    image: "/projects/auth-dashboard.svg",
    imageAlt: "Authentication dashboard preview",
    techStack: ["React", "Firebase", "Tailwind CSS"],
    liveUrl: "https://example.com/auth-dashboard",
    githubUrl: "https://github.com/Abid-Hussain81/auth-dashboard",
    featured: false,
    categories: ["React", "Frontend", "Personal Projects"],
  },
  {
    id: "startup-landing",
    title: "Startup Launch Page",
    description:
      "Minimal startup landing page with waitlist signup, social proof, and FAQ accordion.",
    image: "/projects/startup-landing.svg",
    imageAlt: "Startup landing page preview",
    techStack: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://example.com/startup-landing",
    githubUrl: "https://github.com/Abid-Hussain81/startup-landing",
    featured: false,
    categories: ["Landing Pages", "Frontend"],
  },
];

export const projects = projectDrafts.filter((project) => project.published === true);
export const featuredProjects = projects.filter((p) => p.featured);

export const aiAutomationProjects = [
  {
    id: "folio-document-assistant",
    type: "AI project",
    title: "Folio PDF document assistant",
    challenge: "Help readers find answers in a collection of PDFs without opening every document.",
    contribution: "I built a PDF question-answering app that chunks and embeds documents, retrieves relevant passages, and passes them to Gemini to generate an answer.",
    outcome: "Readers can ask for page references. If the documents provide too little evidence, the assistant explains that it couldn’t find an answer.",
    tools: ["React", "FastAPI", "Gemini", "Pinecone"],
    href: "/services#ai-automation",
    linkText: "Explore document assistant development",
  },
  {
    id: "zibra-product-search",
    type: "Full-stack search project",
    title: "Zibra fashion product search",
    challenge: "Help shoppers find relevant fashion products when they describe an item differently from the store’s catalog.",
    contribution: "I built hybrid search that combines keyword matches with text embeddings in Typesense. The app applies its product eligibility rules before ranking results.",
    outcome: "Shoppers can search by product terms or describe what they want. Both kinds of match contribute to the same ranked list.",
    tools: ["Next.js", "NestJS", "Typesense", "Text embeddings"],
    href: "/services#search-automation",
    linkText: "Explore product search development",
  },
  {
    id: "borrowing-workflow-automation",
    type: "Automation prototype",
    title: "Borrowing request workflow automation",
    challenge: "Send a borrowing event to a workflow and record its result without adding duplicate activity when it retries.",
    contribution: "I connected a Convex borrowing app to n8n with signed webhooks and used event IDs to deduplicate notification receipts.",
    outcome: "A local borrowing request triggered n8n and returned a test notification receipt to the app.",
    tools: ["Convex", "n8n", "Webhooks"],
    href: "/contact#contact-form",
    linkText: "Discuss workflow automation",
  },
] as const;
