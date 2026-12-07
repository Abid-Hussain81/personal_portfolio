import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { InteriorHero, InteriorPage, InteriorPanel } from "@/components/layout/InteriorPage";
import { mindGaugeTravelTechHighlight } from "@/data/resume";
import { createMetadata } from "@/lib/metadata";
import { ServiceStructuredData } from "../service-landing-page";

const service = {
  title: "API & Supplier Integration Services",
  description:
    "Connect REST and GraphQL APIs, travel suppliers, and payment gateways like Stripe and Payzone to your website or web app.",
  path: "/services/api-integration",
};

export const metadata: Metadata = createMetadata(service);

export default function ApiIntegrationPage() {
  return (
    <InteriorPage>
      <ServiceStructuredData {...service} />
      <InteriorHero
        title="API & supplier"
        accent="integrations."
        description="I connect REST and GraphQL APIs to websites and web apps for businesses, agencies, and product teams. I can build a new integration or help troubleshoot an existing one. My TravelTech experience includes hotel availability and booking workflows."
      >
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link className="action-primary" href="/contact#contact-form">
            Discuss your integration <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
          <Link className="action-text" href="/services">
            View all services <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </InteriorHero>

      <Container className="interior-content">
        <div className="interior-grid">
          <InteriorPanel>
            <h2>REST and GraphQL integrations</h2>
            <p className="interior-body">
              Connect a third-party service to a React or Next.js app, or fix an existing integration. I map provider responses into the data the app needs and build useful loading, empty, and error states. The provider&apos;s documentation and the access your team has determine which operations we can support.
            </p>
            <Link className="action-text mt-3" href="/projects">
              View web app projects <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </InteriorPanel>
          <InteriorPanel tone="sage">
            <h2>Hotel availability and booking</h2>
            <p className="interior-body">
              Load hotel and room details, show availability, and check that the selected room is still available before checkout. If availability changes, the interface can explain what happened and let the traveler select another option.
            </p>
            <ul className="mt-3 space-y-2">
              <li>
                <Link className="action-text" href="/services/booking-engine-integration">
                  Explore hotel booking engine integration <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link className="action-text" href="/blog/react-hotel-availability-search">
                  How I handle hotel availability searches in React <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </InteriorPanel>
        </div>

        <div id="payment-gateway-integration" className="mt-6 scroll-mt-28">
          <InteriorPanel>
            <h2>Online payment gateway integration</h2>
            <p className="interior-body">
              I integrate Stripe, Payzone, and other payment gateways for online purchases and bookings. I verify payment status on the server and give customers a clear next step when a payment is declined or interrupted.
            </p>
            <p className="interior-body">
              I use idempotency to prevent duplicate charges when a payment request is retried. Where the provider supports webhooks, I use them to keep the order or booking status in sync with the payment.
            </p>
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
            <p>Share the provider, the workflow you&apos;re building, and where you need help.</p>
          </div>
          <Link className="action-primary" href="/contact#contact-form">
            Discuss your integration <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </InteriorPanel>
      </Container>
    </InteriorPage>
  );
}
