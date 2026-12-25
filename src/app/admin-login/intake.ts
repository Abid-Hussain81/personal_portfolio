import { z } from "zod";
import { contactDecisions, isSuppressed, today, type Lead } from "./model";

export const MAX_BATCH = 30;
export const MAX_REQUEST_BYTES = 300_000;
const text = (max: number) => z.string().trim().max(max);
const httpUrl = z.union([z.literal(""), z.string().trim().url().max(2000).regex(/^https?:\/\//i)]);
export const dateOrEmpty = z.union([z.string().date(), z.literal("")]);
export const outreachFields = {
  grade: text(20), research: text(12_000), draft: text(5000), subject: text(200),
  email: z.union([z.literal(""), text(254).email()]), evidenceUrl: httpUrl,
  verifiedOn: dateOrEmpty.refine(day => !day || day <= today(), "Verification date cannot be in the future"),
  decision: z.enum(contactDecisions), decisionNote: text(1000),
};

// Only intake metadata may be imported. A batch cannot assert previous interactions,
// permission to contact or a won deal. The owner reviews contact eligibility in the editor.
const canonical = z.object({
  name: text(140).min(1), market: text(80).default(""), segment: text(80).default(""),
  contact: text(500).default(""), url: httpUrl.default(""),
  grade: outreachFields.grade.default(""), research: outreachFields.research.default(""),
  draft: outreachFields.draft.default(""), subject: outreachFields.subject.default(""),
  email: outreachFields.email.default(""), evidenceUrl: outreachFields.evidenceUrl.default(""),
  verifiedOn: outreachFields.verifiedOn.default(""), next: text(1000).default("Review evidence and contact eligibility"),
  due: dateOrEmpty.default(""),
});
const legacy = z.object({
  name: text(140).min(1), seg: text(80).default(""), market: text(80).default(""),
  role: text(500).default(""), ref: text(500).default(""), grade: outreachFields.grade.default(""),
  url: httpUrl.default(""), area: text(2000).default(""), fact: text(5000).default(""),
  question: text(2000).default(""), alt: text(2000).default(""), sample: text(2000).default(""),
  msg: outreachFields.draft.default(""), step: text(1000).default("Review evidence and contact eligibility"),
  due: dateOrEmpty.default(""),
}).transform(r => ({
  name: r.name, market: r.market, segment: r.seg, contact: [r.role,r.ref].filter(Boolean).join(" · "),
  url: r.url, grade: r.grade, research: [r.area,r.fact,r.question,r.alt,r.sample].filter(Boolean).join("\n\n"),
  draft: r.msg, next: r.step, due: r.due,
})).pipe(canonical);
export type IntakeRow = z.infer<typeof canonical>;
export type IntakeResult = { index: number; name: string; state: "new" | "duplicate" | "invalid" | "suppressed"; detail: string };

export function parseIntakeRow(raw: unknown) {
  if (raw && typeof raw === "object" && ["seg","msg","fact","step","role","ref"].some(key => key in raw)) {
    return legacy.safeParse(raw);
  }
  return canonical.safeParse(raw);
}

const sharedHosts = ["linkedin.com", "upwork.com", "fiverr.com", "facebook.com", "instagram.com", "google.com", "maps.google.com", "booking.com", "tripadvisor.com", "github.com", "airbnb.com", "linktr.ee"];
function urlKey(input: string) {
  if (!input) return "";
  try {
    const url = new URL(input);
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    const shared = sharedHosts.find(domain => host === domain || host.endsWith("."+domain));
    return shared ? `source:${shared}${url.pathname.replace(/\/+$/, "").toLowerCase()}` : `site:${host}`;
  } catch { return ""; }
}
function nameKey(name: string) {
  return name.normalize("NFKD").replace(/\p{Diacritic}/gu, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
}
function keys(lead: Pick<Lead,"name"|"url"|"contact"|"email">) {
  const email = lead.email || (lead.contact || "").match(/[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)?.[0] || "";
  return [nameKey(lead.name || "") && `name:${nameKey(lead.name || "")}`, urlKey(lead.url), email && `email:${email.toLowerCase()}`].filter(Boolean);
}

export function findDuplicateLead(candidate: Pick<Lead,"name"|"url"|"contact"|"email">, existing: Lead[]) {
  const wanted = new Set(keys(candidate));
  const matches = existing.filter(lead => keys(lead).some(key=>wanted.has(key)));
  return matches.find(isSuppressed) || matches[0];
}

export function planIntake(rows: unknown[], existing: Lead[], makeId: () => string) {
  const seen = new Map<string,Lead>();
  for (const lead of existing) for (const key of keys(lead)) {
    if (!seen.has(key) || isSuppressed(lead)) seen.set(key, lead);
  }
  const results: IntakeResult[] = [];
  const created: Lead[] = [];
  rows.forEach((raw,index) => {
    const parsed = parseIntakeRow(raw);
    const label = raw && typeof raw === "object" && "name" in raw && typeof raw.name === "string" ? raw.name.slice(0,140) : `Row ${index+1}`;
    if (!parsed.success) {
      results.push({index, name:label, state:"invalid",detail:parsed.error.issues.map(i => `${i.path.join(".") || "record"}: ${i.message}`).join("; ")});
      return;
    }
    const row = parsed.data;
    const blocked = raw && typeof raw === "object" && ("stage" in raw && raw.stage === "Do not contact" || "status" in raw && raw.status === "Do not contact" || "decision" in raw && raw.decision === "Do not contact");
    const matches = keys(row).map(k => seen.get(k)).filter((l): l is Lead => Boolean(l));
    const match = matches.find(isSuppressed) || matches[0];
    if (match) {
      results.push({index,name:row.name,state:isSuppressed(match) ? "suppressed" : "duplicate", detail:`Matches ${match.name}. Existing record retained.${blocked && !isSuppressed(match) ? " Incoming record says do not contact; review existing record before outreach." : ""}`});
      return;
    }
    const lead: Lead = {...row,id:makeId(),version:1,stage:blocked ? "Do not contact" : "Review",decision:blocked ? "Do not contact" : "Unreviewed",decisionNote:blocked ? "Suppressed in source import" : "",history:[]};
    created.push(lead);
    for (const key of keys(lead)) seen.set(key,lead);
    results.push({index,name:row.name,state:"new",detail:blocked ? "Import as do not contact; no outreach." : "Review before outreach; no message sent."});
  });
  return {results,created};
}
