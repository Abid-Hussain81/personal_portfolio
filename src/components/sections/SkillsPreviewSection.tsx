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
              My development <em>toolkit</em>
            </h2>
            <p className="text-lead">
              I use Next.js and TypeScript to build the screens customers see, GraphQL to fetch live data, and Stripe and Clerk for payments and sign-in.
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
