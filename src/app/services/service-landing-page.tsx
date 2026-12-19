import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { InteriorHero, InteriorPage, InteriorPanel } from "@/components/layout/InteriorPage";
import { contactHref } from "@/lib/companion-inquiry";
import { profile } from "@/data/profile";
import type { ServiceLanding } from "@/data/service-landings";
import type { ServiceLandingContent } from "./landing-content";

type ServiceSeo = {
  title: string;
  description: string;
  path: string;
};

export function ServiceStructuredData({ title, description, path }: ServiceSeo) {
  const url = new URL(path, profile.siteUrl).href;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: title,
    serviceType: title,
    description,
    url,
    provider: { "@id": new URL("/#aabidev", profile.siteUrl).href },
    areaServed: "Worldwide",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }}
    />
  );
}

export function ServiceAuditLink() {
  return (
    <Link className="action-primary" href="/contact#audit-form">
      Get a Free Website Audit <ArrowUpRight size={18} aria-hidden="true" />
    </Link>
  );
}

export function ServiceLandingPage({
  service,
  content,
}: {
  service: ServiceLanding;
  content: ServiceLandingContent;
}) {
  const { inquiry } = content;
  const primaryAction = inquiry ? (
    <Link className="action-primary" href={contactHref(inquiry.topic)}>
      {inquiry.action} <ArrowUpRight size={18} aria-hidden="true" />
    </Link>
  ) : <ServiceAuditLink />;

  return (
    <InteriorPage>
      <ServiceStructuredData
        title={service.title}
        description={content.description}
        path={`/services/${service.slug}`}
      />
      <InteriorHero title={service.title} description={content.intro}>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
          {primaryAction}
          <Link className="action-text" href="/services">
            <ArrowLeft size={16} aria-hidden="true" /> All services
          </Link>
        </div>
      </InteriorHero>

      <Container className="interior-content">
        <div className="grid gap-6 md:grid-cols-2">
          {content.sections.map(({ heading, body }) => (
            <InteriorPanel key={heading}>
              <h2>{heading}</h2>
              <p className="interior-body">{body}</p>
            </InteriorPanel>
          ))}
        </div>

        <InteriorPanel tone="sage" className="interior-cta">
          <div>
            <h2>{inquiry?.title ?? "What could improve on your site?"}</h2>
            <p>{content.ctaDescription}</p>
          </div>
          {primaryAction}
        </InteriorPanel>

        <InteriorPanel className="mt-6">
          <h2>Related services and projects</h2>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-4">
            {content.relatedLinks.map(({ href, label }) => (
              <li key={href}>
                <Link className="action-text" href={href}>
                  {label} <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </InteriorPanel>
      </Container>
    </InteriorPage>
  );
}
