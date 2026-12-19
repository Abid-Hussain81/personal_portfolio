const roleParts = ["Full-Stack Developer", "AI & Automation Engineer"] as const;

export const profile = {
  name: "Abid Hussain",
  role: roleParts.join(" | "),
  roleParts,
  location: "Lahore, Pakistan",
  tagline: "SaaS MVPs · Online payments · Booking platforms",
  availability: "Available for remote projects and agency partnerships",
  subheadline: "Have a prototype but no way to charge customers? I can deliver a focused SaaS MVP in two weeks, with sign-in, one core workflow and Stripe checkout. We agree on scope and access before the clock starts.",
  about: "I’m a full-stack developer in Lahore, Pakistan. I work with travel teams on hotel search and checkout, and with founders on the first version of a SaaS product. My frontend work includes connecting hotel details and live room availability to the booking flow.",
  email: "dev.abidhussain@gmail.com",
  linkedin: "https://www.linkedin.com/in/abid-hussain-6853043a1/",
  github: "https://github.com/Abid-Hussain81",
  whatsappUrl: process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "https://wa.me/923235782243",
  resumeUrl: "/resume.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.aabidev.site",
  mission: "Build software that makes the next step clear. A guest should know whether a room is available, and a document assistant should show where an answer came from or say when it can’t find one.",
  learningJourney: "I turn Figma designs into responsive React and Next.js interfaces with TypeScript. I connect them to REST and GraphQL APIs, and use PostgreSQL for application data. I also support existing PHP and CodeIgniter applications.",
  careerStory: "Before joining The Mind Gauge, I delivered independent freelance web projects. Since June 2025, I have worked on production applications with designers and backend developers. I also contributed remotely to client projects at Gaply. That experience shapes how I approach responsive design, API integration and cross-stack troubleshooting.",
  whatIDo: [
    "Build hotel search, availability checks and checkout flows",
    "Turn Figma designs into responsive Next.js apps",
    "Set up sign-in, dashboards and subscription payments",
    "Build chatbots that answer questions from your documents",
    "Connect supplier APIs, payment gateways and automated workflows",
    "Add language versions that your team can update",
    "Prepare Vercel previews and help release changes",
    "Maintain existing WordPress and Elementor sites",
  ],
  timeline: [
    { year: "2021 - 2025", title: "BS Information Technology", description: "Studied at MNS University of Agriculture, Multan, graduating with a CGPA of 3.60/4.00." },
    { year: "Before June 2025", title: "Independent Freelance Projects", description: "Delivered freelance web development projects before joining The Mind Gauge." },
    { year: "June 2025 - Present", title: "Frontend Developer at The Mind Gauge", description: "Build React and Next.js interfaces and integrate REST and GraphQL APIs for booking workflows." },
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
