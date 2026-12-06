import type { Metadata } from "next";
import { InteriorPage, InteriorHero } from "@/components/layout/InteriorPage";
import { ResumePageContent } from "@/components/sections/ResumePageContent";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Hospitality Web Development Experience & Resume",
  description:
    "Explore Abid Hussain’s experience with hotel booking workflows, GraphQL, TravelgateX and frontend development. Download the resume or read the full work history.",
  path: "/resume",
});

export default function ResumePage() {
  return (
    <InteriorPage className="experience-page">
      <InteriorHero
        title="Practical experience."
        accent="Thoughtful execution."
        description="The roles behind my work in hotel booking flows, responsive frontend development and travel API integrations."
      />
      <ResumePageContent />
    </InteriorPage>
  );
}
