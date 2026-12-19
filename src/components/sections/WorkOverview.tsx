import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { InteriorPanel } from "@/components/layout/InteriorPage";
import { aiAutomationProjects } from "@/data/projects";

const caseStudies = [
  ...aiAutomationProjects,
  {
    id: "supplier-invoice-auditor",
    type: "Automation demo",
    title: "Supplier Invoice Auditor",
    challenge: "Help reviewers catch quantity and price discrepancies before approving supplier invoices.",
    contribution: "I built a Next.js and Convex app that uses unpdf and parsing rules to prefill invoice details from text-based PDFs. Reviewers confirm the extracted fields and link the invoice to its purchase order and delivery receipt.",
    outcome: "The three-way audit flags discrepancies such as an invoice billing 12 units when only 10 were received. Reviewers can record an approval or rejection in the audit history.",
    tools: ["Next.js", "TypeScript", "Convex", "unpdf"],
    href: "https://invoice-audit.aabidev.site/",
    linkText: "Try the invoice audit demo",
  },
  {
    id: "hotel-details-and-availability",
    type: "Anonymized production work",
    title: "Hotel details and room availability before checkout",
    challenge: "Guests needed current room availability and hotel details while choosing where to stay.",
    contribution: "I used GraphQL to fetch hotel details and check room availability before checkout. I also worked with the team on the TravelgateX integration.",
    outcome: "Guests could see hotel details and check room availability before moving to checkout.",
    tools: ["GraphQL", "TravelgateX", "Booking flows"],
    href: "/services/booking-engine-integration",
    linkText: "Explore booking engine integration",
  },
  {
    id: "reservation-demo",
    type: "Interactive portfolio demo",
    title: "Direct hotel booking demo",
    challenge: "Show what guests need at each step of a direct hotel booking.",
    contribution: "I built a sample booking flow with a date picker, sample room availability, a booking review and a confirmation screen.",
    outcome: "Try choosing dates, reviewing the booking and seeing a sample confirmation.",
    tools: ["Next.js", "React", "TypeScript"],
    href: "/#booking-demo",
    linkText: "Try the reservation demo",
  },
  {
    id: "portfolio-mobile-performance",
    type: "AabiDev performance case study",
    title: "Improving portfolio homepage performance",
    challenge: "A mobile Lighthouse audit flagged heavy startup work on this portfolio’s homepage.",
    contribution: "I replaced the 3D badge’s physics engine with a lightweight spring animation, simplified scene lighting and prioritized the portrait image.",
    outcome: "The local production build removed an 811 KiB physics download while preserving the 3D badge, tap and drag controls, and reduced-motion support.",
    tools: ["Next.js", "Three.js", "Lighthouse"],
    href: "/services/hotel-website-speed-optimization",
    linkText: "Explore website speed optimization",
  },
] as const;

export function WorkOverview() {
  return (
    <Container className="interior-content">
      <div className="grid gap-5 lg:grid-cols-2">
        {caseStudies.map((study) => (
          <InteriorPanel key={study.id} className="flex h-full flex-col items-start" tone="sage">
            <article aria-labelledby={study.id} className="flex h-full flex-col items-start">
              <p className="text-eyebrow text-[var(--sage-body)]">{study.type}</p>
              <h2 className="text-h3 mt-2 scroll-mt-28" id={study.id}>{study.title}</h2>
              <dl className="mt-4 grid gap-4 text-sm leading-relaxed text-muted-foreground">
                <div><dt className="font-semibold text-foreground">Challenge</dt><dd>{study.challenge}</dd></div>
                <div><dt className="font-semibold text-foreground">My contribution</dt><dd>{study.contribution}</dd></div>
                <div><dt className="font-semibold text-foreground">Outcome</dt><dd>{study.outcome}</dd></div>
              </dl>
              <ul className="interior-chips mt-5" aria-label="Technologies and methods">
                {study.tools.map((tech) => <li key={tech}>{tech}</li>)}
              </ul>
              <div className="mt-auto pt-3">
                <Link href={study.href} className="action-text">{study.linkText} <ArrowUpRight size={15} aria-hidden="true" /></Link>
              </div>
            </article>
          </InteriorPanel>
        ))}
      </div>
      <InteriorPanel className="interior-cta">
        <div>
          <h2>Need help with a website or integration?</h2>
          <p>Tell me what you’re building or where your team needs support. If you want feedback on an existing site, request <Link className="font-semibold underline" href="/contact#audit-form">a free website audit</Link>.</p>
        </div>
        <Link className="action-primary" href="/contact#contact-form">Discuss your project <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </InteriorPanel>
    </Container>
  );
}
