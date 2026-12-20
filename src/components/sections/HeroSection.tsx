import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { profile } from "@/data/profile";
import { siteName } from "@/lib/metadata";
import { PortraitFlip } from "@/components/animations/PortraitFlip";
import { Container } from "@/components/layout/Container";
import { HeroBadge } from "@/components/sections/hero-badge/HeroBadge";

const specialties = ["SaaS MVPs", "Online payments", "Booking platforms", "AI chatbots"];
const badgePhoto = "/hero/abid-neutral.webp";
const badgeProfile = {
  name: profile.name,
  title: ["Next.js Developer", "Booking Platforms & SaaS MVPs"] as const,
  location: profile.location,
  // The fixed-size Next image URL uses the 2x candidate, sized for the badge texture.
  photoUrl: getImageProps({ src: badgePhoto, alt: "", width: 192, height: 226 }).props.src,
  resumeUrl: profile.resumeUrl,
  specialties,
};

export function HeroSection() {
  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <Container>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-availability">
              <span className="status-dot" aria-hidden="true" />
              {profile.availability}
            </p>
            <p className="hero-intro">I’m {profile.name}, the developer behind {siteName}.</p>
            <h1 id="hero-heading" className="text-display hero-heading">
              <span>I build SaaS MVPs &amp; booking platforms</span>{" "}
              <span className="hero-heading-accent">with Next.js.</span>
            </h1>
            <p className="hero-description">{profile.subheadline}</p>
            <div className="hero-actions">
              <Link className="action-primary" href="/services/saas-mvp-development">
                See the two-week plan <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <Link className="action-text hero-action-secondary" href="/projects">
                View my work <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-5 text-sm font-medium text-[var(--sage-body)] text-balance">
              React · Next.js · TypeScript · Postgres · Stripe · GraphQL
            </p>
          </div>
          <div className="hero-studio">
            <div className="hero-studio-set" aria-hidden="true" />
            <HeroBadge profile={badgeProfile}>
              <div className="portrait-frame">
                <PortraitFlip
                  front={
                    <figure>
                      <div className="portrait-image"><Image src={badgePhoto} alt="" fill sizes="(min-width: 456px) 240px, 224px" className="object-cover" loading="eager" fetchPriority="high" /></div>
                      <figcaption className="portrait-caption">
                        <p className="portrait-name">{profile.name}</p>
                        <p className="portrait-role">{badgeProfile.title[0]}<br />{badgeProfile.title[1]}</p>
                      </figcaption>
                    </figure>
                  }
                  back={
                    <>
                      <div>
                        <p className="portrait-back-heading">{profile.name}</p>
                        <p className="portrait-back-location">{profile.location}</p>
                      </div>
                      <div className="portrait-back-focus">
                        <p className="portrait-back-heading">Core focus</p>
                        <ul>{specialties.map(specialty => <li key={specialty}>{specialty}</li>)}</ul>
                      </div>
                      <p className="portrait-back-hint" aria-hidden="true"><RotateCcw size={15} />Flip back</p>
                    </>
                  }
                />
              </div>
            </HeroBadge>
          </div>
        </div>
      </Container>
    </section>
  );
}
