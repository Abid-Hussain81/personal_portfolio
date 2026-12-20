import { randomBytes, randomUUID } from "node:crypto";
import { appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { Firestore } from "@google-cloud/firestore";

const [, , command, source] = process.argv;
const folder = ".tracker";
const read = file => JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
const records = () => readdirSync(folder).filter(f => /^lead-[a-f0-9-]+\.json$/.test(f)).map(f => read(folder + "/" + f));

if (command === "init") {
  mkdirSync(folder, { recursive: true, mode: 0o700 });
  const env = existsSync(".env.local") ? readFileSync(".env.local", "utf8") : "";
  if (/^TRACKER_FIREBASE=.+/m.test(env)) throw Error("Firebase configured. Local initialization cancelled.");
  if (!/^TRACKER_PASSWORD=/m.test(env)) {
    appendFileSync(".env.local", "\nTRACKER_PASSWORD=" + randomBytes(24).toString("base64url") + "\n", {mode: 0o600});
  }
  if (!/^TRACKER_LOCAL=/m.test(env)) appendFileSync(".env.local", "TRACKER_LOCAL=1\n");
  const known = new Set(records().map(l => l.name.toLowerCase()));
  for (const r of source ? read(source) : []) {
    if (known.has(r.name.toLowerCase())) continue;
    const lead = {
      id: randomUUID(), version: 1, name: r.name, segment: r.seg, market: r.market,
      contact: [r.role, r.ref].filter(Boolean).join(" · "), grade: r.grade || "",
      url: r.url || "", stage: r.status, next: r.step, due: r.due || "",
      research: [r.area, r.fact, r.question, r.alt, r.sample].filter(Boolean).join("\n\n"),
      draft: r.msg || "", history: [],
    };
    if (lead.url && !/^https?:\/\//i.test(lead.url)) throw Error("Invalid source URL");
    writeFileSync(folder + "/lead-" + lead.id + ".json", JSON.stringify(lead), { flag: "wx", mode: 0o600 });
    known.add(lead.name.toLowerCase());
  }
  console.log("Local leads:", records().length, "Sign in with TRACKER_PASSWORD from .env.local.");
} else if (command === "upload") {
  if (existsSync(".env.local")) process.loadEnvFile(".env.local");
  if (!process.env.TRACKER_FIREBASE) throw Error("Missing TRACKER_FIREBASE in .env.local");
  const credentials = JSON.parse(process.env.TRACKER_FIREBASE);
  if (!source || source !== credentials.project_id) throw Error("Pass the intended Firebase project ID after upload.");
  const db = new Firestore({ projectId: source, credentials, preferRest: true });
  const leads = records();
  if (leads.length > 450) throw Error("Split large imports into smaller batches.");
  await db.runTransaction(async tx => {
    const ref = db.collection("trackerLeads");
    if (!(await tx.get(ref.limit(1))).empty) throw Error("Target already contains leads. Nothing overwritten.");
    for (const lead of leads) tx.create(ref.doc("lead-" + lead.id), lead);
  });
  console.log("Uploaded records:", leads.length);
  await db.terminate();
} else throw Error("Use init [prospects.json] or upload PROJECT_ID");
