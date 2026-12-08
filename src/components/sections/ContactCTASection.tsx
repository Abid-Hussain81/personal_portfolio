import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { Container } from "@/components/layout/Container";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function ContactCTASection() {
  return <section className="section-end"><Container><ScrollReveal direction="scale"><div className="contact-panel">
    <div><h2 className="max-w-lg text-h2">Let&apos;s talk about your project.</h2><p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground">Tell me what you want to build, connect, or automate. For feedback on an existing site, you can also request a website audit.</p></div>
    <div className="flex flex-col items-start gap-3"><Link className="action-primary" href="/contact#audit-form">Get a Free Website Audit <ArrowUpRight size={16} aria-hidden="true" /></Link><Link className="action-text" href="/contact#contact-form">Discuss a project <ArrowUpRight size={15} aria-hidden="true" /></Link><a className="break-all text-xs text-muted-foreground underline decoration-[var(--sage-action-edge)] underline-offset-4 hover:text-foreground" href={"mailto:" + profile.email}>{profile.email}</a></div>
  </div></ScrollReveal></Container></section>;
}
