import type { Metadata } from "next";
import { InteriorHero, InteriorPage } from "@/components/layout/InteriorPage";
import { ProjectsPageContent } from "@/components/sections/ProjectsGrid";
import { WorkOverview } from "@/components/sections/WorkOverview";
import { projects } from "@/data/projects";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "AI, Automation & TravelTech Projects",
  description:
    "Explore Abid Hussain’s projects in PDF question answering, hybrid product search, n8n workflow automation, and TravelgateX hotel booking integrations.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <InteriorPage>
      <InteriorHero
        title="Projects in web development, AI and automation"
        description="Explore how I built a PDF assistant, integrated semantic product search, and automated borrowing events. You can also see my TravelTech work and try the hotel booking demo."
      />
      <WorkOverview />
      {projects.length > 0 && <ProjectsPageContent />}
    </InteriorPage>
  );
}
