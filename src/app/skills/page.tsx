import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/Container";
import { SkillsPageContent } from "@/components/sections/SkillsPageContent";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Full-Stack, AI & Automation Skills",
  description:
    "Explore Abid Hussain’s toolkit for full-stack development, API integrations, semantic search, document question answering, and n8n workflow automation.",
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        title="Full-stack, AI and automation toolkit"
        description="The tools I use to build web applications, integrate APIs, retrieve relevant content with embeddings, and automate workflows."
      />
      <SkillsPageContent />
    </>
  );
}
