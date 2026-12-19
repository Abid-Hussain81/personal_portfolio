import type { Metadata } from "next";
import { InteriorHero, InteriorPage } from "@/components/layout/InteriorPage";
import { ProjectsPageContent } from "@/components/sections/ProjectsGrid";
import { WorkOverview } from "@/components/sections/WorkOverview";
import { projects } from "@/data/projects";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Booking Platforms, Web Apps & AI Projects",
  description:
    "See Abid Hussain’s frontend role on FerienDeals.ch, try an invoice review app and explore projects in AI document search and automation.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <InteriorPage>
      <InteriorHero
        title="Booking platforms, web apps and AI"
        description="Explore my work on a Swiss booking platform, try the invoice review demo or see how a document assistant finds answers in PDFs."
      />
      <WorkOverview />
      {projects.length > 0 && <ProjectsPageContent />}
    </InteriorPage>
  );
}
