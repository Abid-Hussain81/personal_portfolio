import type { Metadata } from "next";
import { InteriorPage, InteriorHero } from "@/components/layout/InteriorPage";
import { ResumePageContent } from "@/components/sections/ResumePageContent";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Full-Stack Web Development Experience & Resume",
  description:
    "Read Abid Hussain’s work history in React, Next.js, WordPress maintenance and travel API integrations. Download his resume as a PDF.",
  path: "/resume",
});

export default function ResumePage() {
  return (
    <InteriorPage className="experience-page">
      <InteriorHero
        title="Web development"
        accent="experience"
        description="My work building responsive applications, maintaining WordPress sites and integrating APIs for travel platforms."
      />
      <ResumePageContent />
    </InteriorPage>
  );
}
