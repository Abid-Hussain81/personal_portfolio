import type { Metadata } from "next";
import { ArrowUpRight, MapPin } from "lucide-react";
import { profile, socialLinks } from "@/data/profile";
import { socialIconMap, MailIcon } from "@/components/icons/SocialIcons";
import { Container } from "@/components/layout/Container";
import { InteriorPage, InteriorHero, InteriorPanel, InteriorReveal } from "@/components/layout/InteriorPage";
import { AuditForm } from "@/components/sections/AuditForm";
import { ContactForm } from "@/components/sections/ContactForm";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Contact & Free Website Audit",
  description: `Contact ${profile.name} about a two-week SaaS MVP, online payments, booking, automation or agency support. You can also request a free website audit.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <InteriorPage className="contact-page">
      <InteriorHero
        title="What do you want to"
        accent="launch or fix?"
        description="Tell me what a customer should be able to do and what’s getting in the way. I’ll reply with next steps and flag any dependencies that could affect the timeline."
      />
      <Container className="interior-content">
        <div className="contact-layout">
          <div className="interior-stack lg:col-start-2 lg:row-start-1">
            <div id="contact-form">
              <InteriorPanel className="contact-form-panel">
                <h2 id="project-heading">Tell me about your project</h2>
                <p>For an MVP, share the first feature and your target date. For a payment or booking issue, include the provider and what happened at checkout.</p>
                <ContactForm className="interior-contact-form" />
              </InteriorPanel>
            </div>
            <div id="audit-form">
              <InteriorPanel className="contact-form-panel">
                <h2 id="audit-heading">Get a free 3-point website audit</h2>
                <p>Share your website and I’ll email you practical feedback on mobile usability, page speed and how easily visitors can take the next step. For hotels and travel websites, the third point includes your booking flow, from room selection into checkout.</p>
                <AuditForm />
              </InteriorPanel>
            </div>
          </div>
          <div className="interior-stack lg:col-start-1 lg:row-start-1">
            <InteriorReveal>
              <InteriorPanel tone="sage" className="contact-direct">
                <h2>Contact me directly</h2>
                <p>I work remotely with businesses and agencies and can arrange some overlap with your team’s working hours.</p>
                <a className="contact-email" href={`mailto:${profile.email}`}><MailIcon className="h-4 w-4 shrink-0" />{profile.email}<ArrowUpRight size={16} className="shrink-0" aria-hidden="true" /></a>
                <p className="contact-meta"><MapPin size={16} className="shrink-0" aria-hidden="true" />{profile.location}</p>
                <p className="contact-meta"><span className="status-dot" aria-hidden="true" />{profile.availability}</p>
              </InteriorPanel>
            </InteriorReveal>
            <InteriorReveal delay={.08}>
              <InteriorPanel tone="lilac">
                <h2 className="resume-section-title">Find me elsewhere</h2>
                <ul className="contact-socials">
                  {socialLinks.map(link => {
                    const Icon = socialIconMap[link.name as keyof typeof socialIconMap];
                    return <li key={link.name}><a href={link.href} target={link.name === "Email" ? undefined : "_blank"} rel={link.name === "Email" ? undefined : "noopener noreferrer"}><Icon className="h-4 w-4" />{link.name}<ArrowUpRight size={13} aria-hidden="true" /></a></li>;
                  })}
                </ul>
              </InteriorPanel>
            </InteriorReveal>
          </div>
        </div>
      </Container>
    </InteriorPage>
  );
}
