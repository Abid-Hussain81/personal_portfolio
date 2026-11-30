import type { Metadata } from "next";
import { ArrowUpRight, MapPin } from "lucide-react";
import { profile, socialLinks } from "@/data/profile";
import { socialIconMap, MailIcon } from "@/components/icons/SocialIcons";
import { Container } from "@/components/layout/Container";
import { InteriorPage, InteriorHero, InteriorPanel, InteriorReveal } from "@/components/layout/InteriorPage";
import { ContactForm } from "@/components/sections/ContactForm";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Discuss Your Hotel Website",
  description: `Contact ${profile.name} about a hotel website, a free website audit, or improvements to your direct booking flow.`,
  path: "/contact",
});

export default function ContactPage() {
  return <InteriorPage className="contact-page">
    <InteriorHero title="Let’s talk about" accent="your hotel website." description="Need a new hotel website, a redesign or a simpler booking experience? Tell me what you want to improve." />
    <Container className="interior-content"><div className="contact-layout">
      <div className="interior-stack">
        <InteriorReveal><InteriorPanel tone="sage" className="contact-direct">
          <h2>Share what<br />your property needs.</h2>
          <p>Tell me about your property, how guests book today and what you’d like to change.</p>
          <a className="contact-email" href={"mailto:" + profile.email}><MailIcon className="h-4 w-4 shrink-0" />{profile.email}<ArrowUpRight size={16} className="shrink-0" aria-hidden="true" /></a>
          <p className="contact-meta"><MapPin size={16} className="shrink-0" aria-hidden="true" />{profile.location}</p>
          <p className="contact-meta"><span className="status-dot" aria-hidden="true" />Available for hotel website projects</p>
        </InteriorPanel></InteriorReveal>
        <InteriorReveal delay={.08}><InteriorPanel tone="lilac"><h2 className="resume-section-title">Find me elsewhere</h2><p className="interior-body">A little more about the work, and a direct way to reach me.</p><ul className="contact-socials">
          {socialLinks.map(link => {
            const Icon = socialIconMap[link.name as keyof typeof socialIconMap];
            return <li key={link.name}><a href={link.href} target={link.name === "Email" ? undefined : "_blank"} rel={link.name === "Email" ? undefined : "noopener noreferrer"}><Icon className="h-4 w-4" />{link.name}<ArrowUpRight size={13} aria-hidden="true" /></a></li>;
          })}
        </ul></InteriorPanel></InteriorReveal>
      </div>
      <InteriorReveal delay={.08}><InteriorPanel className="contact-form-panel"><h2>Tell me about your project.</h2><p>For a free website audit, include your property’s website URL and what you want to improve.</p><ContactForm className="interior-contact-form" /></InteriorPanel></InteriorReveal>
    </div></Container>
  </InteriorPage>;
}
