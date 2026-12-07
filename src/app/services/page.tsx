import type { Metadata } from "next";
import Link from "next/link";
import { AppWindow, ArrowUpRight, Code, Layers } from "lucide-react";
import { services, type Service } from "@/data/services";
import { serviceIconMap } from "@/components/icons/ServiceIcons";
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

const webServices = services.filter(service => service.group === "web-development");
const travelServices = services.filter(service => service.group === "traveltech");
const primaryServices = webServices.slice(0, 3);
const supportingServices = webServices.slice(3);

function SupplierFlow() {
  return (
    <div className="services-supplier-flow" aria-hidden="true">
      <span className="services-flow-node"><AppWindow size={19} />Web app</span>
      <span className="services-flow-connector" />
      <span className="services-flow-node services-flow-node-primary"><Code size={19} />API</span>
      <span className="services-flow-connector" />
      <span className="services-flow-node"><Layers size={19} />Supplier</span>
    </div>
  );
}

function ServiceFeature({ service }: { service: Service }) {
  const Icon = serviceIconMap[service.icon];
  const detail = detailLinks[service.id];
  const isIntegration = service.id === "api-integrations";

  return (
    <article id={service.id} className={`services-feature${isIntegration ? " services-feature-lead" : ""}`}>
      <Icon className="services-feature-icon" size={25} strokeWidth={1.6} aria-hidden="true" />
      <div>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
      </div>
      {isIntegration && <SupplierFlow />}
      <Link
        className="action-text services-feature-action"
        href={detail?.href ?? "/contact#contact-form"}
        aria-label={detail ? undefined : `Discuss ${service.title}`}
      >
        {detail?.label ?? "Discuss this service"} <ArrowUpRight size={16} aria-hidden="true" />
      </Link>
    </article>
  );
}

function ServiceRows({ items }: { items: Service[] }) {
  return (
    <div className="services-directory">
      {items.map(service => {
        const Icon = serviceIconMap[service.icon];
        const detail = detailLinks[service.id];

        return (
          <article className="services-row" id={service.id} key={service.id}>
            <Link className="services-row-link" href={detail?.href ?? "/contact#contact-form"}>
              <Icon className="services-row-icon" size={21} strokeWidth={1.65} aria-hidden="true" />
              <div className="services-row-copy">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
              <span className="services-row-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span>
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
      <Container className="interior-content services-overview-content">
        <section id="web-development" aria-labelledby="web-development-title" className="services-overview-section">
          <h2 id="web-development-title">Web development &amp; support</h2>
          <div className="services-feature-grid">
            {primaryServices.map(service => <ServiceFeature key={service.id} service={service} />)}
          </div>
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
