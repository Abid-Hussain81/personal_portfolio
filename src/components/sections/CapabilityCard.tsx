import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CapabilityDemo } from "@/data/capabilities";
import { BookingPreview, CapabilityTechnicalView, DocumentAssistantPreview, WebhookPreview } from "./CapabilityPreviews";

const notes = {
  booking: "Sample booking",
  webhook: "Simulated requests",
  "document-assistant": "Simulated answers",
} as const;

export function CapabilityCard({ demo }: { demo: CapabilityDemo }) {
  const titleId = `capability-${demo.id}-title`;
  const implementation = (
    <div className="capability-implementation">
      <h5>Implementation flow</h5>
      <ol className="capability-flow">
        {demo.architecture.flow.map(step => (
          <li key={step.title}>
            <strong>{step.title}</strong>
            <p>{step.detail}</p>
          </li>
        ))}
      </ol>
      <p className="capability-technology">{demo.architecture.stack.join(" · ")}</p>
    </div>
  );

  return (
    <article id={`${demo.id}-demo`} className="capability-card" data-demo={demo.id} aria-labelledby={titleId}>
      <header className="capability-card-header">
        <h3 id={titleId} className="text-h3">{demo.title}</h3>
        <p>{demo.description}</p>
        {demo.id === "document-assistant" && (
          <Link className="action-text mt-3" href="/projects#folio-document-assistant">
            See the Folio project <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        )}
      </header>

      <div className="capability-surface capability-stage">
        <div className="capability-surface-heading">
          <h4>{demo.preview}</h4>
          <p>{notes[demo.id]}</p>
        </div>
        {demo.id === "webhook" ? (
          <WebhookPreview>{implementation}</WebhookPreview>
        ) : (
          <>
            {demo.id === "booking" ? <BookingPreview /> : <DocumentAssistantPreview />}
            <CapabilityTechnicalView>{implementation}</CapabilityTechnicalView>
          </>
        )}
      </div>
    </article>
  );
}
