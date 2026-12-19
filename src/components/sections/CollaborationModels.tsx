import Link from "next/link";
import { ArrowUpRight, Handshake, MessagesSquare, Network, Wrench } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { contactHref } from "@/lib/companion-inquiry";

const models = [
  {
    title: "API and supplier integrations",
    Icon: Network,
    description: "A slow supplier response can overwrite a customer’s latest search. I keep results tied to the current request and let customers retry without losing their choices.",
    href: "/services/api-integration",
    action: "Explore API integrations",
  },
  {
    title: "AI chatbots for support teams",
    Icon: MessagesSquare,
    description: "Answering the same policy questions every day? I can add a chatbot that cites your website or PDFs and passes questions it can’t answer to your team.",
    href: contactHref("chatbot"),
    action: "Discuss a support chatbot",
  },
  {
    title: "White-label agency support",
    Icon: Handshake,
    description: "Client deadline approaching and your developers are booked? I can take on a feature under your brand, work in your repository and hand it back with tested pull requests and review notes.",
    href: contactHref("agency"),
    action: "Discuss an agency deadline",
  },
  {
    title: "Repairs to existing apps",
    Icon: Wrench,
    description: "A recurring bug or unfinished feature is blocking a release. I reproduce the issue, finish the affected workflow and add a test your team can run before shipping.",
    href: contactHref("improvements"),
    action: "Describe the issue",
  },
] as const;

export function CollaborationModels() {
  return (
    <section className="section-pad section-divider" aria-labelledby="collaboration-heading">
      <Container>
        <div className="section-heading">
          <h2 className="text-h2" id="collaboration-heading">How we can work together</h2>
          <p className="text-body mt-3">Bring me in for one issue or a specific part of your next release.</p>
        </div>
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {models.map(({ title, Icon, description, href, action }) => (
            <article key={title} className="flex flex-col items-start rounded-2xl border border-border bg-card p-5 sm:p-6">
              <Icon className="mb-4 text-[var(--sage-ink)]" size={23} aria-hidden="true" />
              <h3 className="text-h3">{title}</h3>
              <p className="text-body mt-2 flex-1">{description}</p>
              <Link href={href} className="action-text mt-3">{action} <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
