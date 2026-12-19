import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/Container";
import { SkillsPageContent } from "@/components/sections/SkillsPageContent";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Next.js, Booking & SaaS Development Skills",
  description:
    "Explore Abid Hussain’s stack for booking platforms and SaaS, including Next.js, React, TypeScript, GraphQL, PostgreSQL, Stripe and Clerk.",
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        title="Booking and SaaS development toolkit"
        description="The tools I use for booking flows, subscription products and AI chatbots, from Figma designs to deployment."
      />
      <SkillsPageContent />
    </>
  );
}
