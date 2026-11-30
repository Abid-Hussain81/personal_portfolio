export const profile = {
  name: "Abid Hussain",
  role: "Full Stack Developer (Frontend Focused)",
  specialization: "Hotel Website & Booking System Developer",
  location: "Lahore, Pakistan",
  tagline: "Websites and direct booking experiences for hotels and resorts.",
  subheadline: "I help startup founders and software teams build web applications, booking platforms and API integrations. Clear interfaces, connected workflows and code your team can maintain.",
  about: "I’m an independent web developer in Lahore, Pakistan, with 2+ years of web development experience across freelance and production work. I’ve worked on hotel booking platforms, including loading hotel details and checking room availability before checkout. I bring that experience to websites and reservation flows for independent hotels, boutique properties and resorts.",
  email: "dev.abidhussain@gmail.com",
  linkedin: "https://www.linkedin.com/in/abid-hussain-6853043a1/",
  github: "https://github.com/Abid-Hussain81",
  whatsappUrl: process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "https://wa.me/923235782243",
  resumeUrl: "/resume.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.aabidev.site",
  focus: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "REST APIs", "PHP", "CodeIgniter", "Node.js", "NestJS", "PostgreSQL", "Prisma", "Git", "Figma"],
  mission: "Help independent hotels and resorts showcase their properties online and make it easier for guests to book directly.",
  learningJourney: "My toolkit spans frontend development, backend support, authentication, databases and automation. I choose tools around the requirements and keep learning through practical implementation and debugging.",
  careerStory: "Before joining The Mind Gauge, I delivered independent freelance web projects. Since June 2025, I have worked on production applications with designers and backend developers. I also contributed remotely to client projects at Gaply. That experience shapes how I approach responsive design, API integration and cross-stack troubleshooting.",
  whatIDo: [
    "Build mobile-friendly websites for hotels and resorts",
    "Develop hotel search and reservation flows",
    "Connect websites to booking and availability services",
    "Turn hotel website designs into working pages",
    "Fix issues and maintain existing websites",
    "Improve page speed and the mobile guest experience",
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
  { href: "/services", label: "Expertise" },
  { href: "/resume", label: "Experience" },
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
