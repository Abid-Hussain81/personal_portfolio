import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Check, Download, MapPin } from "lucide-react";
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
  title: "Abid Hussain, Hotel Website & Travel-Tech Developer",
  description: `Meet ${profile.name}, a hotel website and travel-tech developer in ${profile.location}. Available for direct booking projects and remote white-label agency work.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <InteriorPage>
      <InteriorHero
        title="Hotel website & travel-tech development."
        accent="Built around the guest journey."
        description="I help hospitality businesses and agency partners build fast hotel websites, connect travel APIs and make it easier for guests to book directly."
      />

      <Container className="interior-content">
        <div className="interior-grid">
          <div className="interior-stack">
            <InteriorReveal>
              <InteriorPanel>
                <h2>About my work.</h2>
                <p className="interior-body">{profile.about}</p>
              </InteriorPanel>
            </InteriorReveal>

            <InteriorReveal>
              <InteriorPanel tone="peach">
                <h2>How I work remotely</h2>
                <p className="interior-body">I work async-first with written updates, focused pull requests and clear handoffs. I use Git reviews and your team’s CI checks to keep changes reviewable. From Lahore, I can arrange overlap with UK, EU and GCC teams and schedule US overlap when a project needs it.</p>
              </InteriorPanel>
            </InteriorReveal>

            <InteriorReveal>
              <InteriorPanel tone="lilac">
                <h2>How I can help your hotel.</h2>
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
                <h2>From booking UI to backend support</h2>
                <p className="interior-body">{profile.learningJourney}</p>
              </InteriorPanel>
            </InteriorReveal>

            <InteriorReveal>
              <InteriorPanel>
                <h2>Education &amp; experience.</h2>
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
                <p className="about-profile-role">{profile.specialization}</p>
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
                <h2>Make direct booking simpler.</h2>
                <p className="interior-body">{profile.mission}</p>
              </InteriorPanel>
            </InteriorReveal>

            <InteriorReveal>
              <InteriorPanel tone="lilac">
                <h2>Tools for the task.</h2>
                <ul className="interior-chips">
                  {profile.focus.map((tech) => <li key={tech}>{tech}</li>)}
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
              <p>Tell me what needs to improve on your hotel website or where your agency needs engineering support.</p>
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
