import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ToolkitWorkspace } from "./ToolkitWorkspace";

export function SkillsPreviewSection() {
  return (
    <section className="section-pad section-divider" id="toolkit" aria-labelledby="toolkit-heading">
      <Container>
        <ToolkitWorkspace>
          <div className="toolkit-heading">
            <h2 className="text-h2" id="toolkit-heading">
              Web development <em>toolkit</em>
            </h2>
            <p className="text-lead">
              React and Next.js for web apps, REST and GraphQL for integrations, and embeddings, vector search, and n8n for AI and automation work.
            </p>
          </div>
          <Link href="/skills" className="toolkit-full-link">
            Explore the full toolkit <span><ArrowUpRight size={16} aria-hidden="true" /></span>
          </Link>
        </ToolkitWorkspace>
      </Container>
    </section>
  );
}
