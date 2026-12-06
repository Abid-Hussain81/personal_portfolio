"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { Button } from "@/components/ui/Button";
import { profile } from "@/data/profile";
import { auditFormSchema, auditRoles } from "@/lib/audit-form";

type AuditFormData = z.infer<typeof auditFormSchema>;

const fieldClass =
  "w-full rounded-[.65rem] border border-border bg-background px-4 py-3 text-base text-foreground outline-none placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/15 aria-invalid:border-red-500";
const labelClass = "mb-2 block text-sm font-medium text-foreground";

export function AuditForm() {
  const [submitted, setSubmitted] = useState(false);
  const [deliveryError, setDeliveryError] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isDirty, isSubmitting } } = useForm<AuditFormData>({
    resolver: zodResolver(auditFormSchema),
    defaultValues: { website: "", email: "", role: "", _gotcha: "" },
  });

  async function submit(data: AuditFormData) {
    setDeliveryError(false);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "audit", ...data }),
      });
      if (!response.ok) throw new Error("Audit request delivery failed");
      reset();
      setSubmitted(true);
    } catch {
      setDeliveryError(true);
    }
  }

  return (
    <div className="mt-7">
      <div role="status">
        {submitted && (
          <div className="rounded-lg border border-[var(--sage-edge)] bg-[var(--sage-surface)] p-5 text-[var(--sage-ink)]">
            <h3 className="flex items-center gap-2 text-lg font-semibold"><CheckCircle className="h-5 w-5 shrink-0" aria-hidden="true" /> Audit request sent</h3>
            <p className="mt-2 text-sm">I’ll reply by email with feedback on your website.</p>
          </div>
        )}
      </div>
      {!submitted && (
        <form
          aria-labelledby="audit-heading"
          data-contact-form
          data-active={isDirty || isSubmitting}
          method="post"
          action="/api/contact"
          noValidate
          className="grid gap-5"
          onSubmit={handleSubmit(submit)}
        >
          {deliveryError && (
            <p role="alert" className="rounded-lg border border-border bg-secondary p-4 text-sm text-muted-foreground">
              Your audit request couldn’t be sent. Try again or <a className="font-medium text-primary underline underline-offset-4" href={`mailto:${profile.email}`}>email me directly</a>. Your details are still here.
            </p>
          )}
          <div>
            <label htmlFor="audit-website" className={labelClass}>Hotel or Agency Website URL <span className="text-primary" aria-hidden="true">*</span></label>
            <input
              id="audit-website"
              inputMode="url"
              autoComplete="url"
              autoCapitalize="none"
              spellCheck={false}
              required
              maxLength={2048}
              placeholder="example.com"
              aria-invalid={Boolean(errors.website)}
              aria-describedby={errors.website ? "audit-website-error" : undefined}
              className={fieldClass}
              {...register("website")}
            />
            {errors.website && <p id="audit-website-error" role="alert" className="mt-1 text-sm text-red-600">{errors.website.message}</p>}
          </div>
          <div>
            <label htmlFor="audit-email" className={labelClass}>Work Email <span className="text-primary" aria-hidden="true">*</span></label>
            <input
              id="audit-email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "audit-email-error" : undefined}
              className={fieldClass}
              {...register("email")}
            />
            {errors.email && <p id="audit-email-error" role="alert" className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
          </div>
          <div>
            <label htmlFor="audit-role" className={labelClass}>I am a… <span className="font-normal text-muted">(optional)</span></label>
            <select id="audit-role" className={fieldClass} {...register("role")}>
              <option value="">Select your role</option>
              {auditRoles.map(role => <option key={role} value={role}>{role}</option>)}
            </select>
          </div>
          <input type="text" hidden autoComplete="off" {...register("_gotcha")} />
          <Button type="submit" size="lg" className="interior-button w-full sm:w-fit" disabled={isSubmitting}>
            {isSubmitting ? "Sending…" : "Get a Free Website Audit"}
            <Send className="h-4 w-4" aria-hidden="true" />
          </Button>
        </form>
      )}
    </div>
  );
}
