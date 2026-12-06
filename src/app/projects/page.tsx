import type { Metadata } from "next";
import { InteriorHero, InteriorPage } from "@/components/layout/InteriorPage";
import { ProjectsPageContent } from "@/components/sections/ProjectsGrid";
import { WorkOverview } from "@/components/sections/WorkOverview";
import { projects } from "@/data/projects";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Hotel Web Development Projects & Travel-Tech Case Studies",
  description:
    "Explore Abid Hussain’s hotel availability and TravelgateX work, a direct reservation demo, and a measured homepage performance improvement.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <InteriorPage>
      <InteriorHero
        title="Hotel booking & travel-tech work"
        description="See how I’ve worked on the path from looking up a hotel to checking availability and confirming a stay, and how I’ve reduced startup work on this portfolio."
      />
      <WorkOverview />
      {projects.length > 0 && <ProjectsPageContent />}
    </InteriorPage>
  );
}
