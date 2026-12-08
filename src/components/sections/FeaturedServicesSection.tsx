import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ExpertiseGrid } from "./ExpertiseGrid";

export function FeaturedServicesSection() {
  return (
    <section className="expertise-section section-divider" id="expertise" aria-labelledby="expertise-heading">
      <Container>
        <ScrollReveal distance={20} duration={.65} once>
          <div className="expertise-intro">
            <div>
              <p className="expertise-eyebrow">Expertise</p>
              <h2 className="text-h2" id="expertise-heading">Web development and integrations</h2>
            </div>
            <Link className="action-text" href="/services">
              Explore all services <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>
        <ExpertiseGrid />
        <Link className="action-text mt-5" href="/services#ai-automation">
          Explore AI search and workflow automation <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </Container>
    </section>
  );
}
