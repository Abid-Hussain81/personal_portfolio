import Link from "next/link";
import { ArrowUpRight, Briefcase, Handshake } from "lucide-react";
import { Container } from "@/components/layout/Container";

const models = [
  {
    title: "Website projects for businesses",
    Icon: Briefcase,
    description: "Build or redesign your website, maintain a WordPress or Elementor site, or add language versions your team can update.",
    href: "/contact#audit-form",
    action: "Get a Free Website Audit",
  },
  {
    title: "White-label agency partnerships",
    Icon: Handshake,
    description: "Bring me in for React and Next.js development, API integrations, or AI search and workflow automation. I work with your designers and developers through pull requests, CI checks, and documented handoffs.",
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
          <p className="text-body mt-3">Hire me for a project or bring me into your team for ongoing development support.</p>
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
