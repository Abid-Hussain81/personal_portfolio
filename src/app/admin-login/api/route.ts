import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { actions, channels, stages, today, isSuppressed, type Lead } from "../model";
import { MAX_BATCH, MAX_REQUEST_BYTES, outreachFields, planIntake } from "../intake";
import { access, DuplicateLeadError, importLeads, listLeads, localMode, update, type Access } from "./store";

export const runtime = "nodejs";
const lifetime = 8 * 60 * 60;
const cookie = "tracker-session";
const password = () => process.env.TRACKER_PASSWORD || "";
const digest = (s: string) => createHash("sha256").update(s).digest();
const sessionId = (token: string) => createHmac("sha256", password()).update(token).digest("hex");
const reply = (data: object, status = 200) => NextResponse.json(data, {
  status, headers: { "Cache-Control": "private, no-store" },
});

class RequestError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

function errorResponse(error: unknown) {
  if (error instanceof RequestError) return reply({ error: error.message }, error.status);
  if (error instanceof DuplicateLeadError) return reply({ error: error.message }, 409);
  return reply({ error: "Tracker storage unavailable. Check the server configuration." }, 503);
}

async function authenticate(req: NextRequest) {
  const token = req.cookies.get(cookie)?.value;
  if (password().length >= 20 && token && /^[a-f0-9]{64}$/.test(token)) {
    const id = sessionId(token);
    if (((await access())?.sessions[id] || 0) > Date.now()) return id;
  }
  throw new RequestError(401, "Please sign in.");
}

export async function GET(req: NextRequest) {
  try {
    await authenticate(req);
    return reply({ leads: await listLeads(), local: localMode() });
  } catch (error) { return errorResponse(error); }
}

async function login(req: NextRequest, supplied: string) {
  if (password().length < 20) throw new RequestError(503, "Tracker is not configured.");
  const now = Date.now();
  const token = randomBytes(32).toString("hex");
  const valid = timingSafeEqual(digest(supplied), digest(password()));
  // One admin, one shared limit across all serverless instances.
  await update<Access>("access", old => {
    const failures = (old?.failures || []).filter(t => t > now - 10 * 60_000);
    if (failures.length >= 10) throw new RequestError(429, "Too many attempts. Try again in 10 minutes.");
    const active = Object.entries(old?.sessions || {}).filter(([, expiry]) => expiry > now);
    const sessions = Object.fromEntries(active.sort((a,b) => b[1] - a[1]).slice(0, 7));
    if (valid) sessions[sessionId(token)] = now + lifetime * 1000;
    return { sessions, failures: valid ? [] : [...failures, now] };
  });
  if (!valid) throw new RequestError(401, "Incorrect password.");
  const response = reply({ ok: true });
  response.cookies.set(cookie, token, {
    httpOnly: true, sameSite: "strict", path: "/admin-login", maxAge: lifetime,
    secure: !localMode() || req.nextUrl.protocol === "https:",
  });
  return response;
}

const date = z.string().date();
const entry = z.object({
  date: date.refine(day => day <= today()),
  action: z.enum(actions), channel: z.enum(channels), note: z.string().trim().max(5000),
});
const save = z.object({
  op: z.literal("save"),
  id: z.string().uuid(), version: z.number().int().nonnegative(),
  name: z.string().trim().min(1).max(140), segment: z.string().trim().max(80),
  market: z.string().trim().max(80), contact: z.string().trim().max(500),
  url: z.union([z.literal(""), z.string().url().max(2000).regex(/^https?:\/\//i)]),
  stage: z.enum(stages), next: z.string().trim().max(1000),
  due: z.union([date, z.literal("")]), activity: entry.optional(),
  grade:outreachFields.grade.optional(), research:outreachFields.research.optional(),
  draft:outreachFields.draft.optional(), subject:outreachFields.subject.optional(),
  email:outreachFields.email.optional(), evidenceUrl:outreachFields.evidenceUrl.optional(),
  verifiedOn:outreachFields.verifiedOn.optional(), decision:outreachFields.decision.optional(),
  decisionNote:outreachFields.decisionNote.optional(),
});
const command = z.discriminatedUnion("op", [
  z.object({ op: z.literal("login"), password: z.string().max(512) }),
  z.object({ op: z.literal("logout") }), z.object({ op: z.literal("check") }), save,
  z.object({ op: z.literal("preview-import"), rows: z.array(z.unknown()).min(1).max(MAX_BATCH) }),
  z.object({ op: z.literal("import"), rows: z.array(z.unknown()).min(1).max(MAX_BATCH) }),
]);

async function readBody(req: NextRequest) {
  if (Number(req.headers.get("content-length")) > MAX_REQUEST_BYTES) throw new RequestError(413,"Request too large.");
  const reader = req.body?.getReader();
  if (!reader) return null;
  let size = 0;
  const chunks: Uint8Array[] = [];
  try {
    for (;;) {
      const part = await reader.read();
      if (part.done) break;
      size += part.value.byteLength;
      if (size > MAX_REQUEST_BYTES) { await reader.cancel(); throw new RequestError(413,"Request too large."); }
      chunks.push(part.value);
    }
    try { return JSON.parse(Buffer.concat(chunks).toString("utf8")); } catch { return null; }
  } finally { reader.releaseLock(); }
}

export async function POST(req: NextRequest) {
  try {
    const origin = req.headers.get("origin");
    if (!origin || new URL(origin).host !== req.headers.get("host") ||
        !req.headers.get("content-type")?.startsWith("application/json") ||
        (req.headers.has("sec-fetch-site") && req.headers.get("sec-fetch-site") !== "same-origin")) {
      return reply({ error: "Invalid request origin." }, 403);
    }
    const parsed = command.safeParse(await readBody(req));
    if (!parsed.success) return reply({ error: "Check the fields, URL and activity date." }, 400);
    const input = parsed.data;
    if (input.op === "login") return await login(req, input.password);
    const id = await authenticate(req);
    if (input.op === "check") return reply({ ok: true });
    if (input.op === "preview-import") {
      const planned = planIntake(input.rows,await listLeads(),() => randomBytes(16).toString("hex"));
      return reply({results:planned.results});
    }
    if (input.op === "import") {
      const planned = await importLeads(input.rows);
      return reply({results:planned.results, created:planned.created});
    }
    if (input.op === "logout") {
      await update<Access>("access", old => {
        const sessions = { ...old?.sessions };
        delete sessions[id];
        return { sessions, failures: old?.failures || [] };
      });
      const response = reply({ ok: true });
      response.cookies.set(cookie, "", { path: "/admin-login", maxAge: 0 });
      return response;
    }
    const { activity, op, ...fields } = input;
    const lead = await update<Lead>("lead-" + fields.id, old => {
      if ((old?.version ?? 0) !== fields.version) {
        throw new RequestError(409, "This lead changed in another tab. Reload before editing.");
      }
      const history = [...(old?.history || [])];
      const decision = fields.decision ?? old?.decision ?? (old?.stage === "Do not contact" ? "Do not contact" : "Unreviewed");
      const decisionNote = fields.decisionNote ?? old?.decisionNote ?? "";
      const suppressed = isSuppressed({stage:fields.stage,decision});
      if (decision === "Approved" && !suppressed && !decisionNote.trim()) throw new RequestError(400,"Record why this contact is eligible before approving outreach.");
      if (activity && ["Application","First contact","Follow-up"].includes(activity.action) && suppressed) throw new RequestError(400,"This lead is marked do not contact. Do not log new outreach.");
      if (activity) {
        history.unshift({ ...activity, stage:suppressed ? "Do not contact" : fields.stage });
        history.sort((a,b) => b.date.localeCompare(a.date));
      }
      // Preserve any metadata an older client does not submit, and never replace history.
      const result: Lead = { ...old, ...Object.fromEntries(Object.entries(fields).filter(([,value]) => value !== undefined)),
        id:fields.id,name:fields.name,market:fields.market,segment:fields.segment,contact:fields.contact,url:fields.url,
        version: fields.version + 1, history, stage:suppressed ? "Do not contact" : fields.stage,
        next: suppressed ? "Do not contact" : fields.next, due:suppressed ? "" : fields.due,
        grade:fields.grade ?? old?.grade ?? "", draft:fields.draft ?? old?.draft ?? "", research:fields.research ?? old?.research ?? "",
        decision:suppressed ? "Do not contact" : decision,decisionNote,
      };
      if (Buffer.byteLength(JSON.stringify(result)) > 800000) {
        throw new RequestError(413, "This record is full. Archive its history before adding more.");
      }
      return result;
    });
    return reply({ lead, op });
  } catch (error) { return errorResponse(error); }
}
