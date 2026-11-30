import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/Container";
import { ProjectsPageContent } from "@/components/sections/ProjectsGrid";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Projects",
  description:
    "Explore the work behind my experience with hotel reservation flows, room availability and booking integrations.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Work & Capabilities"
        description="Explore my work on hotel booking flows, room availability checks and integrations. Some client and employer work remains private."
      />
      <ProjectsPageContent />
    </>
  );
}
