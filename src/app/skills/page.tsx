import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/Container";
import { SkillsPageContent } from "@/components/sections/SkillsPageContent";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Hotel Web Development & Travel API Toolkit",
  description:
    "Explore the tools Abid Hussain uses for hotel websites and booking platforms, including Next.js, GraphQL, PHP and web performance testing.",
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        title="Skills & Expertise"
        description="The frontend, API and performance tools I use to build hotel websites and support connected booking platforms."
      />
      <SkillsPageContent />
    </>
  );
}
