export const stages = ["Research", "Review", "Ready", "Applied", "Contacted", "Replied", "Call", "Proposal", "Won", "Closed", "On hold", "Do not contact"] as const;
export const channels = ["Application form", "Email", "LinkedIn", "WhatsApp", "Phone", "Meeting", "Referral", "Other"] as const;
export const actions = ["Application", "First contact", "Follow-up", "Reply", "Call", "Proposal", "Won", "Note"] as const;
export const contactDecisions = ["Unreviewed", "Approved", "Do not contact"] as const;
export type ContactDecision = typeof contactDecisions[number];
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
  email?: string;
  subject?: string;
  evidenceUrl?: string;
  verifiedOn?: string;
  decision?: ContactDecision;
  decisionNote?: string;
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

export function isSuppressed(lead: Pick<Lead, "stage" | "decision">) {
  return lead.stage === "Do not contact" || lead.decision === "Do not contact";
}

export function canContact(lead: Pick<Lead,"stage"|"decision">) {
  return lead.decision === "Approved" && !isSuppressed(lead) && !["Won","Closed","On hold"].includes(lead.stage);
}

export function isActive(lead: Lead) {
  return !isSuppressed(lead) && !["Won","Closed","On hold"].includes(lead.stage);
}

export function dueForReview(lead: Lead, day: string) {
  return isActive(lead) && Boolean(lead.due && lead.due <= day);
}

export function dailyAction(lead: Lead, day: string) {
  if (!isActive(lead) || (lead.due && lead.due > day)) return "";
  if (lead.decision !== "Approved") return dueForReview(lead,day) || ["Research","Review","Ready"].includes(lead.stage) ? "Review eligibility" : "";
  if (["Research","Review","Ready"].includes(lead.stage)) return "Prepare first contact";
  if (dueForReview(lead,day)) return lead.next || "Follow up";
  return "";
}

export function salesProgress(leads: Lead[]) {
  return {
    contacted: leads.filter(l => l.history.some(e => ["Application","First contact","Follow-up"].includes(e.action))),
    replied: leads.filter(l => l.history.some(e => e.action === "Reply") || ["Replied","Call","Proposal","Won"].includes(l.stage)),
    proposals: leads.filter(l => l.history.some(e => e.action === "Proposal") || l.stage === "Proposal"),
    won: leads.filter(l => l.stage === "Won"),
  };
}

// A dated activity, rather than a historical stage alone, counts toward a campaign.
export function campaignProgress(leads: Lead[], start: string, end: string) {
  const count = (actions: Activity["action"][]) => leads.filter(lead => lead.history.some(event =>
    event.date >= start && event.date <= end && actions.includes(event.action))).length;
  return {contacted:count(["Application","First contact","Follow-up"]),replied:count(["Reply"]),proposals:count(["Proposal"]),won:count(["Won"])};
}

export const suggestedStage: Partial<Record<Activity["action"], Stage>> = {
  Application: "Applied", "First contact": "Contacted", Reply: "Replied", Call: "Call", Proposal: "Proposal", Won: "Won",
};
