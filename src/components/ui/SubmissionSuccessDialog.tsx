"use client";

import { useEffect, useId, useRef } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";

type SubmissionSuccessDialogProps = {
  title: string;
  description: string;
  onClose: () => void;
};

export function SubmissionSuccessDialog({ title, description, onClose }: SubmissionSuccessDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={onClose}
      className="fixed inset-0 m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-sm overflow-y-auto rounded-2xl border border-[var(--sage-edge)] bg-background p-7 text-center text-foreground shadow-xl backdrop:bg-foreground/45 sm:p-9"
    >
      <div className="mx-auto grid size-14 place-items-center rounded-full border border-[var(--sage-edge)] bg-[var(--sage-surface)] text-[var(--sage-ink)]" aria-hidden="true">
        <Check className="size-7" />
      </div>
      <h2 id={titleId} className="mt-5 text-2xl font-semibold tracking-tight">{title}</h2>
      <p id={descriptionId} className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
      <Button type="button" className="mt-6 w-full sm:w-auto" onClick={() => dialogRef.current?.close()}>
        Done
      </Button>
    </dialog>
  );
}
