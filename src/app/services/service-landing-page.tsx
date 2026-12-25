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

export function ServiceAuditLink({ label = "Get a Free Website Audit" }: { label?: string } = {}) {
  return (
    <Link className="action-primary" href="/contact#audit-form">
      {label} <ArrowUpRight size={18} aria-hidden="true" />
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
  const bookingFocused = service.slug === "hotel-website-design" || service.slug === "booking-engine-integration";
  const primaryAction = inquiry ? (
    <Link className="action-primary" href={contactHref(inquiry.topic)}>
      {inquiry.action} <ArrowUpRight size={18} aria-hidden="true" />
    </Link>
  ) : <ServiceAuditLink label={bookingFocused ? "Get a free 3-point booking audit" : undefined} />;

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
        {bookingFocused && (
          <InteriorPanel tone="sage" className="mb-6">
            <h2>Booking platform experience</h2>
            <p className="interior-body">On FerienDeals.ch, an employer-owned Swiss hotel booking project, I worked on the frontend, integrating GraphQL endpoints for hotel search, live room availability and checkout. You can also try a sample direct-booking flow built with Next.js.</p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              <Link className="action-text" href="/projects#hotel-details-and-availability">See my frontend role <ArrowUpRight size={16} aria-hidden="true" /></Link>
              <Link className="action-text" href="/#booking-demo">Try the sample booking demo <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </InteriorPanel>
        )}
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
            <h2>{inquiry?.title ?? (bookingFocused ? "Get a free 3-point booking audit" : "What could improve on your site?")}</h2>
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
