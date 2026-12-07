import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/Container";
import { SkillsPageContent } from "@/components/sections/SkillsPageContent";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Web Development Skills & Tools",
  description:
    "See the tools Abid Hussain uses for web development, API integration, website maintenance, and deployment, including React, Next.js, WordPress and Vercel.",
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        title="Web development skills and tools"
        description="The tools I use to build responsive interfaces, connect APIs, maintain WordPress sites and deploy updates."
      />
      <SkillsPageContent />
    </>
  );
}
