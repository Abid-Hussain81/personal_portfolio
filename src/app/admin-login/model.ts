export const stages = ["Research", "Review", "Ready", "Applied", "Contacted", "Replied", "Call", "Proposal", "Won", "Closed", "On hold", "Do not contact"] as const;
export const channels = ["Application form", "Email", "LinkedIn", "WhatsApp", "Phone", "Meeting", "Referral", "Other"] as const;
export const actions = ["Application", "First contact", "Follow-up", "Reply", "Call", "Proposal", "Won", "Note"] as const;
export type Stage = typeof stages[number];
export type Activity = {
  date: string;
  action: typeof actions[number];
  channel: typeof channels[number];
  note: string;
  stage: Stage;
};
export type Lead = {
  id: string;
  version: number;
  name: string;
  market: string;
  segment: string;
  contact: string;
  url: string;
  grade: string;
  research: string;
  draft: string;
  stage: Stage;
  next: string;
  due: string;
  history: Activity[];
};

export function today() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Karachi" }).format(new Date());
}

export function shortDate(date?: string) {
  if (!date) return "—";
  return new Date(date + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export function lastContact(lead: Lead) {
  return lead.history.find(event => event.action !== "Note");
}

export function dueForReview(lead: Lead, day: string) {
  return Boolean(lead.due && lead.due <= day && !["Won", "Closed", "Do not contact"].includes(lead.stage));
}

export const suggestedStage: Partial<Record<Activity["action"], Stage>> = {
  Application: "Applied", "First contact": "Contacted", Reply: "Replied", Call: "Call", Proposal: "Proposal", Won: "Won",
};
