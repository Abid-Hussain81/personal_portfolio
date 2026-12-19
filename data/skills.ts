export type Skill = { name: string };
export type SkillCategory = { id: string; title: string; skills: Skill[] };
export const skillCategories: SkillCategory[] = [
  { id: "core", title: "Booking & SaaS Development", skills: ["Next.js", "React", "TypeScript", "PostgreSQL", "GraphQL", "Stripe", "Clerk", "AI chatbot integration", "Figma to code"].map(name => ({ name })) },
  { id: "frontend", title: "Frontend & Responsive Interfaces", skills: ["JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "shadcn/ui", "Zustand", "TanStack Query", "Zod"].map(name => ({ name })) },
  { id: "backend", title: "Backend, Data & APIs", skills: ["Node.js", "NestJS", "REST APIs", "Convex", "Prisma ORM", "JWT Authentication", "Webhooks", "Axios"].map(name => ({ name })) },
  { id: "ai", title: "AI Search & Automation", skills: ["Text Embeddings", "Semantic Search", "Hybrid Search", "RAG", "Gemini API", "Pinecone", "Typesense", "n8n"].map(name => ({ name })) },
  { id: "tools", title: "Deployment & Performance", skills: ["Git", "GitHub", "Vercel", "Postman", "Docker", "Lighthouse", "Google PageSpeed Insights", "Image Optimization"].map(name => ({ name })) },
  { id: "maintenance", title: "Additional Skills & Maintenance", skills: ["PHP", "CodeIgniter", "MySQL", "WordPress", "Elementor", "Theme & Plugin Management", "Compatibility Testing"].map(name => ({ name })) },
];
