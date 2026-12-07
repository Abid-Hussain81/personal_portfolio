import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { serviceIconMap } from "@/components/icons/ServiceIcons";
import { Container } from "@/components/layout/Container";
import {
  InteriorPage,
  InteriorHero,
  InteriorReveal,
  InteriorPanel,
} from "@/components/layout/InteriorPage";
import { createMetadata } from "@/lib/metadata";
import { ServiceAuditLink } from "./service-landing-page";

export const metadata: Metadata = createMetadata({
  title: "Web Development, WordPress & TravelTech Services",
  description:
    "API and supplier integrations, custom web development, and WordPress and Elementor support for businesses, agencies, and TravelTech teams.",
  path: "/services",
});

const detailLinks: Partial<Record<string, { href: string; label: string }>> = {
  "hotel-websites": { href: "/services/hotel-website-design", label: "Explore hotel website design" },
  "booking-platforms": { href: "/services/booking-engine-integration", label: "Explore booking engine integration" },
  "api-integrations": { href: "/services/api-integration", label: "Explore API & supplier integrations" },
  "website-performance": { href: "/services/hotel-website-speed-optimization", label: "Explore hotel website speed optimization" },
};

const serviceGroups = [
  { id: "web-development", title: "Web development & support" },
  { id: "traveltech", title: "TravelTech & hospitality" },
] as const;

const tones = ["sage", "lilac", "", "peach", "", "sage", "lilac", ""];

export default function ServicesPage() {
  return (
    <InteriorPage>
      <InteriorHero
        title="Web development"
        accent="services."
        description="I connect APIs and travel suppliers, build websites and web apps, and develop and maintain WordPress sites for businesses and agencies. My TravelTech work includes hotel websites and direct booking systems."
      >
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link href="/contact#contact-form" className="action-primary">
            Discuss your project <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
          <Link href="#traveltech" className="action-text">
            Explore TravelTech services <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </InteriorHero>
      <Container className="interior-content space-y-12">
        {serviceGroups.map(({ id, title }) => (
          <section key={id} id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28">
            <h2 id={`${id}-title`} className="mb-5 text-2xl font-medium tracking-tight sm:text-3xl">
              {title}
            </h2>
            <div className="services-detail-grid">
              {services.filter((service) => service.group === id).map((service, index) => {
                const Icon = serviceIconMap[service.icon];
                const detail = detailLinks[service.id];
                const tone = tones[index];
                return (
                  <InteriorReveal key={service.id} delay={(index % 3) * .07}>
                    <article
                      id={service.id}
                      className={`interior-panel service-detail-card${tone ? ` tone-${tone}` : ""}`}
                    >
                      <span className="interior-icon">
                        <Icon size={23} strokeWidth={1.6} aria-hidden="true" />
                      </span>
                      <h3 className="mt-6 text-[1.375rem] leading-snug font-medium">{service.title}</h3>
                      <p>{service.description}</p>
                      <Link
                        href={detail?.href ?? "/contact#contact-form"}
                        className="action-text"
                        aria-label={detail ? undefined : `Discuss ${service.title}`}
                      >
                        {detail?.label ?? "Discuss this service"} <ArrowUpRight size={16} aria-hidden="true" />
                      </Link>
                    </article>
                  </InteriorReveal>
                );
              })}
            </div>
          </section>
        ))}

        <InteriorReveal>
          <InteriorPanel tone="sage" className="interior-cta">
            <div>
              <h2>Want a second look at your site?</h2>
              <p>
                Share your website and I&apos;ll review mobile usability and page speed, plus a key step such as sending an inquiry or making a booking.
              </p>
            </div>
            <ServiceAuditLink />
          </InteriorPanel>
        </InteriorReveal>
      </Container>
    </InteriorPage>
  );
}
