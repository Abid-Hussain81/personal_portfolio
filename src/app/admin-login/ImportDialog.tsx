"use client";

import { useEffect, useRef, useState } from "react";
import { FileUp, X } from "lucide-react";
import type { Lead } from "./model";
import type { IntakeResult } from "./intake";
import { MAX_BATCH, MAX_REQUEST_BYTES } from "./intake";

type ImportReply = { results: IntakeResult[]; created?: Lead[] };

export default function ImportDialog({close, run, onImported}: {
  close: () => void;
  run: (op: "preview-import"|"import", rows: unknown[]) => Promise<ImportReply>;
  onImported: (leads: Lead[]) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [source,setSource] = useState("");
  const [rows,setRows] = useState<unknown[]>();
  const [results,setResults] = useState<IntakeResult[]>();
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState("");
  const [done,setDone] = useState(false);
  useEffect(() => { const el=dialog.current!; el.showModal(); return () => el.close(); },[]);
  function invalidate(text: string) { setSource(text); setRows(undefined); setResults(undefined); setDone(false); setError(""); }
  async function preview() {
    setBusy(true); setError(""); setRows(undefined); setResults(undefined);
    try {
      const raw: unknown = JSON.parse(source.replace(/^\uFEFF/,""));
      if (!Array.isArray(raw) || !raw.length || raw.length > MAX_BATCH) throw new Error(`Paste a JSON array with 1–${MAX_BATCH} leads.`);
      if (new TextEncoder().encode(JSON.stringify(raw)).length > MAX_REQUEST_BYTES - 100) throw new Error("This batch is too large. Split it into smaller batches.");
      const response = await run("preview-import",raw);
      setRows(raw); setResults(response.results);
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to preview leads."); }
    finally { setBusy(false); }
  }
  async function ingest() {
    if (!rows) return;
    setBusy(true); setError("");
    try {
      const response=await run("import",rows);
      setResults(response.results); setDone(true); onImported(response.created || []);
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to import leads."); }
    finally { setBusy(false); }
  }
  const counts = results?.reduce((a,r) => ({...a,[r.state]:a[r.state]+1}),{new:0,duplicate:0,invalid:0,suppressed:0});
  return <dialog ref={dialog} aria-labelledby="import-title" onCancel={e=>{e.preventDefault();if(!busy)close();}}>
    <form onSubmit={e=>{e.preventDefault();void preview();}}>
      <div className="tr-flex tr-modal-head"><div><div className="tr-kicker">Safe intake</div><h2 id="import-title">Import researched leads</h2></div><button type="button" aria-label="Close" disabled={busy} onClick={close}><X size={21}/></button></div>
      <div className="tr-fields">
        <p>Paste Codex&apos;s JSON export or select a file. Review matches and invalid entries before saving. Existing records and history are never overwritten.</p>
        <label className="tr-import-file"><FileUp size={17}/> JSON file<input type="file" accept=".json,application/json" disabled={busy||done} onChange={async e=>{
          const file=e.target.files?.[0]; if(!file)return;
          if(file.size > MAX_REQUEST_BYTES) {setError("File too large. Split it into smaller batches.");return;}
          try {invalidate(await file.text());} catch {setError("Unable to read file.");}
        }}/></label>
        <label>Lead JSON (max {MAX_BATCH} per batch)<textarea rows={8} value={source} disabled={busy||done} onChange={e=>invalidate(e.target.value)} placeholder={'[\n  {"name":"Example Hotel","url":"https://example.com","research":"Verified issue or opportunity","draft":"Personalized draft"}\n]'}/></label>
        <details><summary>Supported fields</summary><p>name (required), market, segment, contact, email, url, evidenceUrl, verifiedOn (YYYY-MM-DD), grade, research, subject, draft, next, due. The original Codex export format (seg, role, ref, fact, msg, step) is supported too. Imported leads require eligibility review; a source marked Do not contact stays suppressed.</p></details>
        {counts && <div className="tr-import-summary" role="status"><b>{counts.new} {done?"added":"new"}</b><span>{counts.duplicate} duplicates</span><span>{counts.suppressed} blocked matches</span><span>{counts.invalid} invalid</span></div>}
        {results?.map(r=><article className="tr-import-result" key={r.index}><span className="tr-pill" data-intake={r.state}>{r.state}</span><div><b>{r.name}</b><p>{r.detail}</p></div></article>)}
        {done && <p className="tr-notice">Import finished. No outbound messages were sent.</p>}
      </div>
      <div className="tr-modal-foot">{error && <p role="alert" className="tr-error">{error}</p>}
        <div className="tr-flex"><button type="button" disabled={busy} onClick={close}>{done?"Done":"Cancel"}</button>{!done && <div className="tr-actions"><button type="submit" className="tr-outline" disabled={!source.trim()||busy}>{busy?"Working…":"Preview"}</button><button type="button" className="tr-primary" onClick={ingest} disabled={busy||!rows||!counts?.new}>Import {counts?.new||0} new</button></div>}</div>
      </div>
    </form>
  </dialog>;
}
