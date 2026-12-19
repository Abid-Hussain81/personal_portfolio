import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Download, MapPin } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { profile, stats } from "@/data/profile";
import { Container } from "@/components/layout/Container";
import {
  InteriorHero,
  InteriorPage,
  InteriorPanel,
  InteriorReveal,
} from "@/components/layout/InteriorPage";
import { Button } from "@/components/ui/Button";
import { CollaborationModels } from "@/components/sections/CollaborationModels";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: `${profile.name}, Full-Stack Developer & AI Engineer`,
  description: `Meet ${profile.name}, a full-stack developer in ${profile.location} building web apps, document assistants, and n8n workflows, with a specialty in TravelTech.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <InteriorPage>
      <InteriorHero
        title="About Abid Hussain"
        description="I build booking platforms and SaaS products with Next.js. My work also includes document assistants, product search and workflow automation."
      />

      <Container className="interior-content">
        <div className="interior-grid">
          <div className="interior-stack">
            <InteriorReveal>
              <InteriorPanel>
                <h2>About my work</h2>
                <p className="interior-body">{profile.about}</p>
              </InteriorPanel>
            </InteriorReveal>

            <InteriorReveal>
              <InteriorPanel tone="sage">
                <h2>How I use AI and automation</h2>
                <p className="interior-body">Folio uses embeddings to find relevant passages in PDFs and answer questions from them. Zibra uses embeddings to help shoppers find fashion products by meaning as well as keywords. I’ve also used n8n to connect application events to automated workflows.</p>
                <Link href="/projects#folio-document-assistant" className="action-text mt-3">See the projects <ArrowRight size={16} aria-hidden="true" /></Link>
              </InteriorPanel>
            </InteriorReveal>

            <InteriorReveal>
              <InteriorPanel tone="peach">
                <h2>How I work with your team</h2>
                <p className="interior-body">At The Mind Gauge, I work with designers on responsive interfaces and with backend developers on API integrations and debugging. I share written updates, open focused pull requests for review, and follow your team’s CI checks. At handoff, I document how to run, maintain, or deploy the changes.</p>
              </InteriorPanel>
            </InteriorReveal>

            <InteriorReveal>
              <InteriorPanel tone="lilac">
                <h2>How I can help</h2>
                <ul className="about-capabilities">
                  {profile.whatIDo.map((item) => (
                    <li key={item}>
                      <Check size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </InteriorPanel>
            </InteriorReveal>

            <InteriorReveal>
              <InteriorPanel>
                <h2>Frontend, APIs &amp; backend</h2>
                <p className="interior-body">{profile.learningJourney}</p>
              </InteriorPanel>
            </InteriorReveal>

            <InteriorReveal>
              <InteriorPanel>
                <h2>Education &amp; experience</h2>
                <div className="about-timeline">
                  {profile.timeline.map((item) => (
                    <div key={item.title} className="about-timeline-item">
                      <p className="text-sm font-medium text-primary">{item.year}</p>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  ))}
                </div>
              </InteriorPanel>
            </InteriorReveal>
          </div>

          <aside className="interior-stack" aria-label="Profile and approach">
            <InteriorReveal delay={0.08}>
              <InteriorPanel tone="sage">
                <div className="about-profile-image">
                  <Image
                    src="/Profile.jpg"
                    alt={profile.name}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 580px, 90vw"
                    priority
                  />
                </div>
                <h2 className="about-profile-name">{profile.name}</h2>
                <p className="about-profile-role">{profile.role}</p>
                <p className="about-profile-role flex items-center gap-2">
                  <MapPin size={16} aria-hidden="true" />
                  {profile.location}
                </p>
                <a className="action-text mt-3" href={profile.resumeUrl} download>
                  <Download size={16} aria-hidden="true" />
                  Download resume
                </a>
              </InteriorPanel>
            </InteriorReveal>

            <InteriorReveal>
              <div className="about-stats" aria-label="Professional facts">
                {stats.map((stat) => (
                  <div key={stat.label} className="about-stat">
                    <strong>{stat.value}</strong>
                    <p>{stat.label}</p>
                  </div>
                ))}
              </div>
            </InteriorReveal>

            <InteriorReveal>
              <InteriorPanel tone="sage">
                <h2>Easy to use and maintain</h2>
                <p className="interior-body">{profile.mission}</p>
              </InteriorPanel>
            </InteriorReveal>

            <InteriorReveal>
              <InteriorPanel tone="lilac">
                <h2>Tools I use</h2>
                <ul className="interior-chips">
                  {skillCategories[0].skills.map(({ name }) => <li key={name}>{name}</li>)}
                </ul>
              </InteriorPanel>
            </InteriorReveal>
          </aside>
        </div>
      </Container>

      <CollaborationModels />

      <Container className="section-end">
        <InteriorReveal>
          <InteriorPanel tone="sage" className="interior-cta">
            <div>
              <h2>Have something in mind?</h2>
              <p>Tell me what you want to build, what needs fixing, or where your team needs development support.</p>
            </div>
            <Button href="/contact#contact-form" className="action-primary">
              Start a conversation <ArrowRight size={18} aria-hidden="true" />
            </Button>
          </InteriorPanel>
        </InteriorReveal>
      </Container>
    </InteriorPage>
  );
}
