import type { Metadata } from "next";
import Link from "next/link";
import { featuredServices, services, type FeaturedService, type Service } from "@/data/services";
import { ServiceIcon, serviceFlowIcons, serviceIcons } from "@/components/icons/ServiceIcons";
import { Container } from "@/components/layout/Container";
import {
  InteriorPage,
  InteriorHero,
  InteriorPanel,
} from "@/components/layout/InteriorPage";
import { createMetadata } from "@/lib/metadata";
import { ServiceAuditLink } from "./service-landing-page";
import "./services-overview.css";

export const metadata: Metadata = createMetadata({
  title: "Booking Platform, SaaS & AI Chatbot Development",
  description:
    "Build a travel booking platform, launch a SaaS MVP with sign-in and payments, or add a chatbot that answers from your documents.",
  path: "/services",
});

const detailLinks: Partial<Record<string, { href: string; label: string }>> = {
  "hotel-websites": { href: "/services/hotel-website-design", label: "Explore hotel website design" },
  "booking-platforms": { href: "/services/booking-engine-integration", label: "Explore booking engine integration" },
  "api-integrations": { href: "/services/api-integration", label: "Explore API & supplier integrations" },
  "website-performance": { href: "/services/hotel-website-speed-optimization", label: "Explore hotel website speed optimization" },
};

const supportingServices = services.filter(service => !service.featured && service.group === "web-development");
const travelServices = services.filter(service => !service.featured && service.group === "traveltech");

function SupplierFlow() {
  return (
    <div className="services-supplier-flow" aria-hidden="true">
      <span className="services-flow-node"><ServiceIcon asset={serviceFlowIcons.window} />Web app</span>
      <span className="services-flow-connector" />
      <span className="services-flow-node services-flow-node-primary"><ServiceIcon asset={serviceFlowIcons.code} />API</span>
      <span className="services-flow-connector" />
      <span className="services-flow-node"><ServiceIcon asset={serviceFlowIcons.layers} />Supplier</span>
    </div>
  );
}

function ServiceTitle({ service }: { service: Service }) {
  return (
    <h3 className="services-title">
      <ServiceIcon asset={serviceIcons[service.id]} />
      <span>{service.title}</span>
    </h3>
  );
}

function ServiceFeature({ service }: { service: FeaturedService }) {
  const detail = detailLinks[service.id];
  const isBooking = service.id === "booking-platforms";

  return (
    <article id={service.id} className={`services-feature${isBooking ? " services-feature-lead" : ""}`}>
      <div>
        <ServiceTitle service={service} />
        <p>{service.description}</p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          {service.deliverables.map(item => <li key={item}>{item}</li>)}
        </ul>
      </div>
      {isBooking && <SupplierFlow />}
      <div className="flex flex-wrap gap-x-5">
        <Link className="action-text services-feature-action" href="/contact#contact-form">
          {service.action} <ServiceIcon asset={serviceFlowIcons.arrow} className="services-arrow-icon" />
        </Link>
        {detail && <Link className="action-text services-feature-action" href={detail.href}>{detail.label}</Link>}
      </div>
    </article>
  );
}

function ServiceRows({ items }: { items: Service[] }) {
  return (
    <div className="services-directory">
      {items.map(service => {
        const detail = detailLinks[service.id];

        return (
          <article className="services-row" id={service.id} key={service.id}>
            <Link className="services-row-link" href={detail?.href ?? "/contact#contact-form"}>
              <div className="services-row-copy">
                <ServiceTitle service={service} />
                <p>{service.description}</p>
              </div>
              <span className="services-row-arrow" aria-hidden="true">
                <ServiceIcon asset={serviceFlowIcons.arrow} className="services-arrow-icon" />
              </span>
            </Link>
          </article>
        );
      })}
    </div>
  );
}

export default function ServicesPage() {
  return (
    <InteriorPage className="services-overview">
      <InteriorHero
        title="Booking platforms,"
        accent="SaaS and AI chatbots."
        description="I can build your first product or join your team to improve a specific part of it, from checking a room rate to handling a subscription renewal."
      >
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link href="/contact#contact-form" className="action-primary">
            Discuss your project <ServiceIcon asset={serviceFlowIcons.arrow} className="services-arrow-icon" />
          </Link>
          <Link href="#traveltech" className="action-text">
            Explore TravelTech services <ServiceIcon asset={serviceFlowIcons.arrow} className="services-arrow-icon" />
          </Link>
          <Link href="#search-automation" className="action-text">
            Explore AI and automation <ServiceIcon asset={serviceFlowIcons.arrow} className="services-arrow-icon" />
          </Link>
        </div>
      </InteriorHero>
      <Container className="interior-content services-overview-content">
        <section id="web-development" aria-labelledby="web-development-title" className="services-overview-section">
          <h2 id="web-development-title">What I can build for you</h2>
          <div className="services-feature-grid">
            {featuredServices.map(service => <ServiceFeature key={service.id} service={service} />)}
          </div>
          <h2 className="mt-12">Integrations and ongoing support</h2>
          <ServiceRows items={supportingServices} />
        </section>

        <section id="traveltech" aria-labelledby="traveltech-title" className="services-overview-section services-travel-section">
          <h2 id="traveltech-title">TravelTech &amp; hospitality</h2>
          <ServiceRows items={travelServices} />
        </section>

        <InteriorPanel tone="sage" className="interior-cta">
          <div>
            <h2>Want a second look at your site?</h2>
            <p>Share your website and I&apos;ll review mobile usability and page speed, plus a key step such as sending an inquiry or making a booking.</p>
          </div>
          <ServiceAuditLink />
        </InteriorPanel>
      </Container>
    </InteriorPage>
  );
}
