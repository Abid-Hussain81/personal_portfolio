export type Skill = { name: string };
export type SkillCategory = { id: string; title: string; skills: Skill[] };
export const skillCategories: SkillCategory[] = [
  { id: "frontend", title: "Frontend & Responsive Interfaces", skills: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "shadcn/ui", "Zustand", "TanStack Query", "Zod"].map(name => ({ name })) },
  { id: "backend", title: "Backend & API Integration", skills: ["REST APIs", "GraphQL", "PHP", "CodeIgniter", "Node.js", "NestJS", "Convex", "Axios"].map(name => ({ name })) },
  { id: "ai", title: "AI Search & Document Assistants", skills: ["Text Embeddings", "Semantic Search", "Hybrid Search", "RAG", "Gemini API", "Pinecone", "Typesense"].map(name => ({ name })) },
  { id: "data-auth", title: "Data, Authentication & Automation", skills: ["MySQL", "PostgreSQL", "Prisma ORM", "Clerk", "JWT Authentication", "Webhooks", "n8n"].map(name => ({ name })) },
  { id: "tools", title: "Development, Deployment & Performance", skills: ["Git", "GitHub", "Vercel", "Postman", "Figma", "VS Code", "Docker", "Lighthouse", "Google PageSpeed Insights", "Image Optimization"].map(name => ({ name })) },
  { id: "wordpress", title: "WordPress & Website Maintenance", skills: ["WordPress", "Elementor", "Theme & Plugin Management", "Compatibility Testing", "Website Troubleshooting"].map(name => ({ name })) },
];
