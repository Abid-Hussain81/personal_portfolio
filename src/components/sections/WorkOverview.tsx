import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { InteriorPanel } from "@/components/layout/InteriorPage";

const caseStudies = [
  {
    id: "hotel-details-and-availability",
    type: "Anonymized production work",
    title: "Hotel details and room availability before checkout",
    challenge: "A travel platform needed hotel details and room availability to be available during the booking journey.",
    contribution: "I used GraphQL to load the hotel details and check room availability in the frontend before checkout. I also collaborated on the TravelgateX integration.",
    outcome: "The flow surfaced hotel details and checked room availability before guests proceeded to checkout.",
    tools: ["GraphQL", "TravelgateX", "Booking flows"],
    href: "/services/booking-engine-integration",
    linkText: "Explore booking engine integration",
  },
  {
    id: "reservation-demo",
    type: "Interactive portfolio demo",
    title: "A direct reservation from dates to confirmation",
    challenge: "Show what a guest needs at each point in a direct reservation without relying on a live hotel system.",
    contribution: "I built a mock booking flow with a themed date picker, room availability, a booking review and a confirmation screen.",
    outcome: "Visitors can try the full sample journey and see the information a guest receives after confirming.",
    tools: ["Next.js", "React", "TypeScript"],
    href: "/#capabilities",
    linkText: "Try the reservation demo",
  },
  {
    id: "portfolio-mobile-performance",
    type: "AabiDev performance case study",
    title: "Reducing startup work for an interactive homepage",
    challenge: "A mobile Lighthouse audit flagged heavy startup work on the hospitality portfolio’s homepage.",
    contribution: "I replaced the 3D badge’s physics engine with a lightweight spring animation, simplified scene lighting and prioritized the portrait image.",
    outcome: "The local production build removed an 811 KiB physics download and retained the automatically rendered badge, tap and drag interactions, and reduced-motion fallback.",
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
              <h2 className="text-h3 mt-2" id={study.id}>{study.title}</h2>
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
          <h2>Have a similar project?</h2>
          <p>Let’s look at your hotel website, how guests book today or where your team needs integration support.</p>
        </div>
        <Link className="action-primary" href="/contact#audit-form">Get a Free Website Audit <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </InteriorPanel>
    </Container>
  );
}
