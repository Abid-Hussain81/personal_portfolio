import { Firestore } from "@google-cloud/firestore";
import { existsSync, readFileSync, readdirSync, renameSync, writeFileSync, unlinkSync } from "node:fs";
import { join } from "node:path";
import type { Lead } from "../model";
import { findDuplicateLead, planIntake } from "../intake";
import { randomUUID } from "node:crypto";

let db: Firestore | undefined;

export function localMode() {
  return !process.env.VERCEL && process.env.TRACKER_LOCAL === "1" && !process.env.TRACKER_FIREBASE;
}

function database() {
  if (!db) {
    const credentials = JSON.parse(process.env.TRACKER_FIREBASE || "{}");
    if (!credentials.project_id || !credentials.private_key || !credentials.client_email) {
      throw new Error("Firebase is not configured");
    }
    db = new Firestore({ projectId: credentials.project_id, credentials, preferRest: true });
  }
  return db;
}

const localDir = join(process.cwd(), ".tracker");
const localPath = (key: string) => join(localDir, key + ".json");

export async function listLeads(): Promise<Lead[]> {
  if (localMode()) {
    return readdirSync(localDir).filter(file => /^lead-[a-f0-9-]+\.json$/.test(file))
      .map(file => JSON.parse(readFileSync(join(localDir, file), "utf8")));
  }
  const snapshot = await database().collection("trackerLeads").get();
  return snapshot.docs.map(doc => doc.data() as Lead);
}

// Local mode runs in one Node process. Keep read/modify/rename synchronous.
// Hosted updates use a Firestore transaction to protect concurrent edits.
export class DuplicateLeadError extends Error {
  constructor(public existing: Lead) { super(`A matching lead already exists: ${existing.name}. Open the existing lead instead.`); }
}

export async function update<T extends object>(key: string, change: (old?: T) => T): Promise<T> {
  if (localMode()) {
    const path = localPath(key);
    const old = existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) as T : undefined;
    const result = change(old);
    if (!old && key.startsWith("lead-")) {
      const files = readdirSync(localDir).filter(file=>/^lead-[a-f0-9-]+\.json$/.test(file));
      const duplicate=findDuplicateLead(result as unknown as Lead,files.map(file=>JSON.parse(readFileSync(join(localDir,file),"utf8")) as Lead));
      if(duplicate)throw new DuplicateLeadError(duplicate);
    }
    writeFileSync(path + ".tmp", JSON.stringify(result), { mode: 0o600 });
    renameSync(path + ".tmp", path);
    return result;
  }
  const store = database();
  const ref = store.collection(key.startsWith("lead-") ? "trackerLeads" : "trackerPrivate").doc(key);
  return store.runTransaction(async tx => {
    const current = await tx.get(ref);
    const result = change(current.data() as T | undefined);
    if (!current.exists && key.startsWith("lead-")) {
      const existing = await tx.get(store.collection("trackerLeads"));
      const duplicate=findDuplicateLead(result as unknown as Lead,existing.docs.map(doc=>doc.data() as Lead));
      if(duplicate)throw new DuplicateLeadError(duplicate);
    }
    tx.set(ref, result);
    return result;
  });
}

// Run duplicate detection inside the same transaction that creates records. No
// existing document or activity history is changed, even on a repeated import.
export async function importLeads(rows: unknown[]) {
  if (localMode()) {
    // This synchronous critical section matches the single-process local store.
    const files = readdirSync(localDir).filter(file => /^lead-[a-f0-9-]+\.json$/.test(file));
    const existing = files.map(file => JSON.parse(readFileSync(join(localDir,file),"utf8")) as Lead);
    const planned = planIntake(rows,existing,randomUUID);
    const written: string[] = [];
    try {
      for (const lead of planned.created) {
        const path = localPath("lead-" + lead.id);
        writeFileSync(path,JSON.stringify(lead),{mode:0o600,flag:"wx"});
        written.push(path);
      }
    } catch (error) {
      for (const path of written) unlinkSync(path);
      throw error;
    }
    return planned;
  }
  const store = database(), collection = store.collection("trackerLeads");
  return store.runTransaction(async tx => {
    const snapshot = await tx.get(collection);
    const planned = planIntake(rows,snapshot.docs.map(doc => doc.data() as Lead),randomUUID);
    for (const lead of planned.created) tx.create(collection.doc("lead-" + lead.id),lead);
    return planned;
  });
}

export type Access = { failures: number[]; sessions: Record<string, number> };

export async function access(): Promise<Access | undefined> {
  if (localMode()) {
    const path = localPath("access");
    return existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : undefined;
  }
  return (await database().collection("trackerPrivate").doc("access").get()).data() as Access | undefined;
}
