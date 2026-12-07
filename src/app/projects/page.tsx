import type { Metadata } from "next";
import { InteriorHero, InteriorPage } from "@/components/layout/InteriorPage";
import { ProjectsPageContent } from "@/components/sections/ProjectsGrid";
import { WorkOverview } from "@/components/sections/WorkOverview";
import { projects } from "@/data/projects";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Web Development Projects & TravelTech Case Studies",
  description:
    "See Abid Hussain’s work on hotel availability with GraphQL and TravelgateX, a direct booking demo, and the performance work behind AabiDev.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <InteriorPage>
      <InteriorHero
        title="Selected web development projects"
        description="See my contribution to a live hotel booking platform, try a sample reservation, and learn how I reduced startup work on this portfolio."
      />
      <WorkOverview />
      {projects.length > 0 && <ProjectsPageContent />}
    </InteriorPage>
  );
}
