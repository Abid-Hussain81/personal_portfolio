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
    title: testimonials.length ? "Client Testimonials" : "Work History & Project Examples",
    description: testimonials.length
      ? "Read feedback from clients and collaborators about working with Abid Hussain."
      : "Find Abid Hussain’s work history, AI and automation projects, TravelTech case studies, and LinkedIn profile.",
    path: "/testimonials",
  }),
  robots: { index: testimonials.length > 0, follow: true },
};

export default function TestimonialsPage() {
  if (testimonials.length === 0) {
    return (
      <>
        <PageHeader
          title="Work history and project examples"
          description="See the teams I’ve worked with and explore my projects in web development, AI, automation, and TravelTech."
        />
        <Container className="section-pad">
          <div className="flex flex-wrap gap-6">
            <Link className="font-semibold text-primary" href="/resume">View work history</Link>
            <Link className="font-semibold text-primary" href="/projects">View case studies</Link>
            <a className="font-semibold text-primary" href={profile.linkedin} target="_blank" rel="noopener noreferrer">View LinkedIn profile</a>
          </div>
        </Container>
      </>
    );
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
