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
  title: "Hotel Web Development & Booking Services",
  description:
    "Custom hotel web design, direct booking engine integration, and website speed optimization for hotels, resorts, agencies, and travel-tech teams.",
  path: "/services",
});

const detailLinks: Partial<Record<string, { href: string; label: string }>> = {
  "web-applications": { href: "/services/hotel-website-design", label: "Explore hotel website design" },
  "booking-platforms": { href: "/services/booking-engine-integration", label: "Explore booking engine integration" },
  "api-integrations": { href: "/services/api-integration", label: "Explore travel-tech API integration" },
  "figma-to-code": { href: "/services/hotel-website-design", label: "Explore hotel website redesign" },
  "website-performance": { href: "/services/hotel-website-speed-optimization", label: "Explore website speed optimization" },
};

export default function ServicesPage() {
  const tones = ["sage", "lilac", undefined, "peach", undefined, "sage", "lilac", undefined];

  return (
    <InteriorPage>
      <InteriorHero
        title="Hotel websites &"
        accent="direct booking."
        description="I build custom hotel and resort websites, connect reservation systems, and improve website speed. I also work remotely with digital agencies and travel-tech teams as a white-label development partner."
      />
      <Container className="interior-content">
        <div className="services-detail-grid">
          {services.map((service, index) => {
            const Icon = serviceIconMap[service.icon];
            const detail = detailLinks[service.id];
            return (
              <InteriorReveal key={service.id} delay={(index % 3) * .07}>
                <article
                  id={service.id}
                  className={"interior-panel service-detail-card" + (tones[index] ? " tone-" + tones[index] : "")}
                >
                  <div className="service-detail-top">
                    <span className="interior-icon">
                      <Icon size={23} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <span className="service-detail-index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h2>{service.title}</h2>
                  <p>{service.description}</p>
                  {detail ? (
                    <Link href={detail.href} className="action-text">
                      {detail.label} <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  ) : (
                    <Link href="/contact" className="action-text" aria-label={"Discuss " + service.title}>
                      Discuss this service <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  )}
                </article>
              </InteriorReveal>
            );
          })}
        </div>

        <InteriorReveal>
          <InteriorPanel tone="sage" className="interior-cta">
            <div>
              <h2>Want a second look at your site?</h2>
              <p>
                Send me your website and I’ll review how guests find rooms, check availability, and book on mobile.
              </p>
            </div>
            <ServiceAuditLink />
          </InteriorPanel>
        </InteriorReveal>
      </Container>
    </InteriorPage>
  );
}
