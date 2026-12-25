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
              <h2 className="text-h2" id="expertise-heading">What’s holding up your launch?</h2>
            </div>
            <Link className="action-text" href="/services">
              Explore all services <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>
        <ExpertiseGrid />
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 rounded-2xl border border-border bg-card px-5 py-4 sm:px-7">
          <div>
            <p className="text-eyebrow text-[var(--sage-body)]">Featured company project</p>
            <h3 className="text-h3 mt-1">FerienDeals.ch — Swiss hotel booking platform</h3>
          </div>
          <Link className="action-text" href="/projects#hotel-details-and-availability">
            See my frontend role <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link className="action-text" href="/services/hotel-website-design">
            Hotel website design <ArrowRight size={14} aria-hidden="true" />
          </Link>
          <Link className="action-text" href="/contact#audit-form">
            Request a free 3-point booking audit <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
