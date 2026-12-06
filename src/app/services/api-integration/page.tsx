import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { InteriorHero, InteriorPage, InteriorPanel } from "@/components/layout/InteriorPage";
import { mindGaugeTravelTechHighlight } from "@/data/resume";
import { createMetadata } from "@/lib/metadata";
import { ServiceAuditLink, ServiceStructuredData } from "../service-landing-page";

const service = {
  title: "Travel-Tech & Hotel API Integration",
  description:
    "Hire a remote API integration developer for REST and GraphQL, TravelgateX implementation support, and hotel availability and booking workflows.",
  path: "/services/api-integration",
};

export const metadata: Metadata = createMetadata(service);

export default function ApiIntegrationPage() {
  return (
    <InteriorPage>
      <ServiceStructuredData {...service} />
      <InteriorHero
        title="API integration for"
        accent="travel-tech."
        description="I connect REST and GraphQL APIs to React and Next.js apps for hotels, travel platforms, and digital agencies. I work remotely from Lahore, Pakistan, on availability, reservation workflows, and the interfaces guests use to book."
      >
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
          <ServiceAuditLink />
          <Link className="action-text" href="/contact">
            Discuss your integration <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </InteriorHero>

      <Container className="interior-content">
        <div className="interior-grid">
          <InteriorPanel>
            <h2>REST and GraphQL integrations</h2>
            <p className="interior-body">
              Connect an existing API to a new interface, map responses into application data, or debug an integration that already runs in production. I build the loading, empty, and error states users see when a service responds slowly or returns incomplete data.
            </p>
            <Link className="action-text mt-3" href="/blog/react-hotel-availability-search">
              How I handle hotel availability searches in React <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </InteriorPanel>
          <InteriorPanel tone="sage">
            <h2>Hotel availability and booking</h2>
            <p className="interior-body">
              Load hotel and room details, show availability, and check that the selected room is still available before checkout. If availability changes, the interface can explain what happened and let the traveler select another option.
            </p>
            <Link className="action-text mt-3" href="/services/booking-engine-integration">
              Explore hotel booking engine integration <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </InteriorPanel>
        </div>

        <div className="mt-6">
          <InteriorPanel tone="peach">
            <h2>TravelgateX integration experience</h2>
            <p className="interior-body">{mindGaugeTravelTechHighlight}</p>
            <Link className="action-text mt-3" href="/resume">
              See my work experience <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </InteriorPanel>
        </div>

        <InteriorPanel tone="sage" className="interior-cta">
          <div>
            <h2>Have an API to connect?</h2>
            <p>Share the provider, the workflow you’re building, and where the integration needs support.</p>
          </div>
          <Link className="action-primary" href="/contact">
            Let&apos;s talk <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </InteriorPanel>
      </Container>
    </InteriorPage>
  );
}
