import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ExternalLink } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { capabilityDemos } from "@/data/capabilities";
import { CapabilityCard } from "./CapabilityCard";

export function CapabilitiesSection() {
  return (
    <section className="section-pad section-divider capabilities-section" id="capabilities" aria-labelledby="capabilities-heading">
      <Container>
        <div className="capabilities-intro">
          <ScrollReveal distance={20} duration={0.6} once>
            <div className="section-heading">
              <h2 className="text-h2" id="capabilities-heading">Interactive demos</h2>
              <p className="text-lead">Use sample data to ask questions about a document, test webhook responses, or try a hotel reservation.</p>
            </div>
          </ScrollReveal>
          <Link className="action-text capabilities-contact" href="/contact#contact-form">
            Discuss a similar project <ExternalLink size={13} aria-hidden="true" />
          </Link>
        </div>
        <div className="capabilities-grid">
          {capabilityDemos.map((demo, index) => (
            <ScrollReveal key={demo.id} className={demo.id === "document-assistant" ? "capability-entry capability-entry-featured" : "capability-entry"} delay={index * 0.08} distance={24} duration={0.65} once>
              <CapabilityCard demo={demo} />
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
