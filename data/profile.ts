const roleParts = ["Full-Stack Developer", "AI & Automation Engineer"] as const;

export const profile = {
  name: "Abid Hussain",
  role: roleParts.join(" | "),
  roleParts,
  location: "Lahore, Pakistan",
  tagline: "API integrations · AI search & automation · TravelTech",
  availability: "Available for remote projects and agency partnerships",
  subheadline: "I connect APIs and payment gateways, build custom web apps, and add AI features that help people find products or answers in their documents. I automate workflows with n8n and specialize in TravelTech, from hotel search to direct booking.",
  about: "I’m a full-stack developer based in Lahore, Pakistan. I build web applications, connect APIs, and help businesses and agencies maintain the sites their customers already use. TravelTech is my specialty. I’ve used GraphQL to fetch hotel details and check room availability before checkout, and collaborated on the TravelgateX integration.",
  email: "dev.abidhussain@gmail.com",
  linkedin: "https://www.linkedin.com/in/abid-hussain-6853043a1/",
  github: "https://github.com/Abid-Hussain81",
  whatsappUrl: process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "https://wa.me/923235782243",
  resumeUrl: "/resume.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.aabidev.site",
  focus: ["React.js", "Next.js", "TypeScript", "GraphQL", "REST APIs", "Text embeddings", "Semantic search", "n8n", "PHP", "CodeIgniter"],
  mission: "Build software that makes the next step clear. A guest should know whether a room is available, and a document assistant should show where an answer came from or say when it can’t find one.",
  learningJourney: "I work with React, Next.js and TypeScript on the frontend, REST and GraphQL for integrations, and PHP and CodeIgniter in existing applications. I use Lighthouse and PageSpeed Insights to diagnose slow pages and check the impact of changes.",
  careerStory: "Before joining The Mind Gauge, I delivered independent freelance web projects. Since June 2025, I have worked on production applications with designers and backend developers. I also contributed remotely to client projects at Gaply. That experience shapes how I approach responsive design, API integration and cross-stack troubleshooting.",
  whatIDo: [
    "Connect travel suppliers, payment gateways, and other APIs",
    "Build responsive websites and web applications",
    "Develop Elementor pages and maintain WordPress sites",
    "Build document assistants, semantic search, and workflow automation",
    "Set up language versions that your team can update",
    "Build hotel search and direct booking flows",
    "Troubleshoot existing websites and improve page speed",
    "Prepare Vercel previews and help release changes",
  ],
  timeline: [
    { year: "2021 - 2025", title: "BS Information Technology", description: "Studied at MNS University of Agriculture, Multan, graduating with a CGPA of 3.60/4.00." },
    { year: "Before June 2025", title: "Independent Freelance Projects", description: "Delivered freelance web development projects before joining The Mind Gauge." },
    { year: "June 2025 - Present", title: "Frontend Developer at The Mind Gauge", description: "Build and maintain production interfaces, integrate REST APIs and support PHP and CodeIgniter applications." },
    { year: "September 2025 - January 2026", title: "Frontend Developer at Gaply", description: "Contributed remotely to client web applications in a part-time role." },
  ],
} as const;

export const navLinks = [
  { href: "/", label: "Overview" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/resume", label: "Experience" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export const stats = [
  { label: "Across freelance & production work", value: "2+ years" },
  { label: "Information Technology", value: "BS IT" },
  { label: "University CGPA", value: "3.60/4.00" },
  { label: "Open to international opportunities", value: "Remote" },
] as const;

export const socialLinks = [
  { name: "GitHub", href: profile.github, label: "GitHub profile" },
  { name: "LinkedIn", href: profile.linkedin, label: "LinkedIn profile" },
  { name: "Email", href: "mailto:" + profile.email, label: "Send email" },
] as const;
