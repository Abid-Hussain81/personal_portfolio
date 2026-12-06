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
  title: "Free Hotel Website Audit & Agency Inquiries",
  description: `Request a free website audit or contact ${profile.name} about hotel website development, direct booking integrations and white-label agency projects worldwide.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <InteriorPage className="contact-page">
      <InteriorHero
        title="Let’s talk about"
        accent="your hospitality project."
        description="Get feedback on your hotel website, discuss a booking integration or bring me in as a white-label development partner."
      />
      <Container className="interior-content">
        <div className="contact-layout">
          <div className="interior-stack lg:col-start-2 lg:row-start-1">
            <div id="audit-form">
              <InteriorPanel className="contact-form-panel">
                <h2 id="audit-heading">Get a free website audit</h2>
                <p>Share your website and I’ll email you feedback on mobile usability, page speed and the path to booking.</p>
                <AuditForm />
              </InteriorPanel>
            </div>
            <div id="contact-form">
              <InteriorPanel className="contact-form-panel">
                <h2 id="project-heading">Tell me about your project</h2>
                <p>Share what you’re building, how guests book today or where your team needs development support.</p>
                <ContactForm className="interior-contact-form" />
              </InteriorPanel>
            </div>
          </div>
          <div className="interior-stack lg:col-start-1 lg:row-start-1">
            <InteriorReveal>
              <InteriorPanel tone="sage" className="contact-direct">
                <h2>Work with me from anywhere</h2>
                <p>I work remotely with hotels, resorts, digital agencies and travel-tech teams worldwide.</p>
                <a className="contact-email" href={`mailto:${profile.email}`}><MailIcon className="h-4 w-4 shrink-0" />{profile.email}<ArrowUpRight size={16} className="shrink-0" aria-hidden="true" /></a>
                <p className="contact-meta"><MapPin size={16} className="shrink-0" aria-hidden="true" />{profile.location}</p>
                <p className="contact-meta"><span className="status-dot" aria-hidden="true" />Available for Global Remote Work &amp; Agency Partnerships</p>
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
