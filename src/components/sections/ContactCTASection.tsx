import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { Container } from "@/components/layout/Container";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function ContactCTASection() {
  return <section className="section-end"><Container><ScrollReveal direction="scale"><div className="contact-panel">
    <div><h2 className="max-w-lg text-h2">Ready to launch or stuck at checkout?</h2><p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground">Send me your prototype or describe the step that’s failing. I’ll suggest what to tackle first and whether a two-week build fits.</p></div>
    <div className="flex flex-col items-start gap-3"><Link className="action-primary" href="/contact#contact-form">Discuss your project <ArrowUpRight size={16} aria-hidden="true" /></Link><Link className="action-text" href="/contact#audit-form">Get a free website audit <ArrowUpRight size={15} aria-hidden="true" /></Link><a className="break-all text-xs text-muted-foreground underline decoration-[var(--sage-action-edge)] underline-offset-4 hover:text-foreground" href={"mailto:" + profile.email}>{profile.email}</a></div>
  </div></ScrollReveal></Container></section>;
}
