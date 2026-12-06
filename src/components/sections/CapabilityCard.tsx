import type { CapabilityDemo } from "@/data/capabilities";
import { BookingPreview, CapabilityTechnicalView, DashboardPreview, DesignSystemPreview } from "./CapabilityPreviews";

const notes = {
  booking: "Sample booking",
  dashboard: "Simulated requests",
  "design-system": "Sample workspace",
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
    <article className="capability-card" data-demo={demo.id} aria-labelledby={titleId}>
      <header className="capability-card-header">
        <h3 id={titleId} className="text-h3">{demo.title}</h3>
        <p>{demo.description}</p>
      </header>

      <div className="capability-surface capability-stage">
        <div className="capability-surface-heading">
          <h4>{demo.preview}</h4>
          <p>{notes[demo.id]}</p>
        </div>
        {demo.id === "dashboard" ? (
          <DashboardPreview>{implementation}</DashboardPreview>
        ) : (
          <>
            {demo.id === "booking" ? <BookingPreview /> : <DesignSystemPreview />}
            <CapabilityTechnicalView>{implementation}</CapabilityTechnicalView>
          </>
        )}
      </div>
    </article>
  );
}
