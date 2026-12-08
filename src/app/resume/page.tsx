import type { Metadata } from "next";
import { InteriorPage, InteriorHero } from "@/components/layout/InteriorPage";
import { ResumePageContent } from "@/components/sections/ResumePageContent";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Full-Stack, AI & Automation Experience and Resume",
  description:
    "Read Abid Hussain’s work history and see selected projects in semantic search, document assistants, and n8n automation. Download the résumé as a PDF.",
  path: "/resume",
});

export default function ResumePage() {
  return (
    <InteriorPage className="experience-page">
      <InteriorHero
        title="Experience"
        accent="and résumé."
        description="My work on production web apps and travel API integrations, plus projects in AI search, document question answering, and workflow automation."
      />
      <ResumePageContent />
    </InteriorPage>
  );
}
