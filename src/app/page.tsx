import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { FeaturedServicesSection } from "@/components/sections/FeaturedServicesSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { SkillsPreviewSection } from "@/components/sections/SkillsPreviewSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactCTASection } from "@/components/sections/ContactCTASection";
import { CollaborationModels } from "@/components/sections/CollaborationModels";
import { HomeEffects } from "@/components/animations/HomeEffects";
import { createMetadata } from "@/lib/metadata";
import "./home-effects.css";
import "./process-showcase.css";
import "./expertise-cards.css";
import "./capability-demos.css";
import "./experience-workspace.css";
import "./toolkit-panels.css";

export const metadata: Metadata = createMetadata();

export default function HomePage() {
  return (
    <HomeEffects>
      <HeroSection />
      <FeaturedServicesSection />
      <CollaborationModels />
      <CapabilitiesSection />
      <ProcessSection />
      <FeaturedProjectsSection />
      <SkillsPreviewSection />
      <ContactCTASection />
    </HomeEffects>
  );
}
