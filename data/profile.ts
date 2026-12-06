export const profile = {
  name: "Abid Hussain",
  role: "Full Stack Developer (Frontend Focused)",
  specialization: "Hotel Website & Booking System Developer",
  location: "Lahore, Pakistan",
  tagline: "Hotel websites, direct booking flows and travel API integrations.",
  availability: "Available for Global Remote Work & Agency Partnerships",
  subheadline: "I build fast hotel websites and direct booking flows, and partner remotely with agencies and travel-tech teams on booking integrations.",
  about: "I’m Abid Hussain, an independent hotel website and travel-tech developer based in Lahore, Pakistan. My work spans freelance delivery and production frontend development. On a travel platform, I used GraphQL to fetch hotel details and check room availability before checkout, and collaborated on the TravelgateX integration. I bring that experience to mobile hotel websites, direct booking flows and reservation system integrations.",
  email: "dev.abidhussain@gmail.com",
  linkedin: "https://www.linkedin.com/in/abid-hussain-6853043a1/",
  github: "https://github.com/Abid-Hussain81",
  whatsappUrl: process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "https://wa.me/923235782243",
  resumeUrl: "/resume.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.aabidev.site",
  focus: ["React.js", "Next.js", "TypeScript", "GraphQL", "REST APIs", "PHP", "CodeIgniter", "Git", "Figma"],
  mission: "Help independent hotels and resorts showcase their properties online and make it easier for guests to book directly.",
  learningJourney: "I use Next.js, React and TypeScript for responsive interfaces, GraphQL and REST for booking data, and PHP and CodeIgniter to support existing applications. I use Lighthouse and PageSpeed Insights to diagnose performance issues and check the impact of changes.",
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
