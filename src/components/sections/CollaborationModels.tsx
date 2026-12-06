import Link from "next/link";
import { ArrowUpRight, BedDouble, Handshake } from "lucide-react";
import { Container } from "@/components/layout/Container";

const models = [
  {
    title: "Direct hotel & resort projects",
    Icon: BedDouble,
    description: "Build or redesign a hotel website, make rooms easy to compare, connect a direct booking flow and improve speed on mobile.",
    href: "/contact#audit-form",
    action: "Get a Free Website Audit",
  },
  {
    title: "White-label agency & travel-tech partnerships",
    Icon: Handshake,
    description: "Bring in frontend and full-stack support for Next.js, React, TypeScript, PHP and CodeIgniter projects, including TravelgateX and OTA API integration work. Schedule overlap with UK, EU, MENA or US teams as needed.",
    href: "/contact#contact-form",
    action: "Discuss a partnership",
  },
] as const;

export function CollaborationModels() {
  return (
    <section className="section-pad section-divider" aria-labelledby="collaboration-heading">
      <Container>
        <div className="section-heading">
          <h2 className="text-h2" id="collaboration-heading">How we can work together</h2>
          <p className="text-body mt-3">Based in Lahore, Pakistan. Available remotely for hotels, resorts, digital agencies and travel startups worldwide.</p>
        </div>
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {models.map(({ title, Icon, description, href, action }) => (
            <article key={title} className="flex flex-col items-start rounded-2xl border border-border bg-card p-5 sm:p-7">
              <Icon className="mb-4 text-[var(--sage-ink)]" size={23} aria-hidden="true" />
              <h3 className="text-h3">{title}</h3>
              <p className="text-body mt-2 flex-1">{description}</p>
              <Link href={href} className="action-text mt-3">{action} <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
