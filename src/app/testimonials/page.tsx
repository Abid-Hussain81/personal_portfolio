import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/data/profile";
import { testimonials } from "@/data/testimonials";
import { PageHeader, Container } from "@/components/layout/Container";
import { TestimonialCard } from "@/components/sections/TestimonialsPreviewSection";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/FadeIn";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...createMetadata({
    title: testimonials.length ? "Client Testimonials" : "Professional Background & References",
    description: "Find Abid Hussain’s professional background and references for hotel website, booking system and travel API work.",
    path: "/testimonials",
  }),
  robots: { index: testimonials.length > 0, follow: true },
};

export default function TestimonialsPage() {
  if (testimonials.length === 0) {
    return <><PageHeader title="Professional Background" description="Explore my experience with hotel booking workflows, frontend development and remote collaboration." /><Container className="section-pad"><p className="max-w-2xl text-muted-foreground">Visit my LinkedIn profile or read the case studies to see where I’ve contributed to hospitality projects.</p><div className="mt-6 flex flex-wrap gap-6"><a className="font-semibold text-primary" href={profile.linkedin} target="_blank" rel="noopener noreferrer">View LinkedIn profile</a><Link className="font-semibold text-primary" href="/projects">View case studies</Link></div></Container></>;
  }
  return (
    <>
      <PageHeader
        title="Testimonials"
        description="Hear from clients and collaborators who have worked with me on web development projects."
      />
      <Container className="section-pad">
        <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <StaggerItem key={testimonial.id}>
              <TestimonialCard testimonial={testimonial} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </>
  );
}
