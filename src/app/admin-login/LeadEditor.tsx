"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Copy, Plus, X } from "lucide-react";
import { actions, channels, shortDate, stages, suggestedStage, today, type Activity, type Lead, type Stage } from "./model";

export default function LeadEditor({lead, close, save}: {
  lead?: Lead;
  close: () => void;
  save: (data: object) => Promise<void>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [stage,setStage] = useState<Stage>(lead?.stage || "Research");
  const [logging,setLogging] = useState(false);
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState("");
  const [copied,setCopied] = useState(false);
  const [id] = useState(() => lead?.id ?? crypto.randomUUID());
  const day = today();

  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { action, date, channel, note, ...fields } = Object.fromEntries(new FormData(event.currentTarget));
    setError(""); setBusy(true);
    try {
      await save({ ...fields, stage, id, version: lead?.version ?? 0,
        activity: logging ? { action, date, channel, note } : undefined });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save. Please try again.");
      setBusy(false);
    }
  }

  return <dialog ref={dialog} aria-labelledby="lead-name" onCancel={e => { e.preventDefault(); if (!busy) close(); }}>
    <form onSubmit={submit}>
      <div className="tr-flex tr-modal-head">
        <div><div className="tr-kicker">{lead ? "Lead details" : "Pipeline"}</div><h2 id="lead-name">{lead?.name || "Add lead"}</h2></div>
        <button type="button" onClick={close} aria-label="Close" disabled={busy}><X size={21}/></button>
      </div>
      <div className="tr-fields">
        {lead && <div className="tr-reference">
          <p>{lead.contact || "No contact details yet"}</p>
          {lead.url && <a href={lead.url} target="_blank" rel="noreferrer">View source <ArrowUpRight size={15}/></a>}
          {lead.research && <details><summary>Research {lead.grade && "· Tier " + lead.grade}</summary><p>{lead.research}</p></details>}
          {lead.draft && <details><summary>Message draft</summary><p>{lead.draft}</p>
            <button type="button" onClick={async () => {
              try { await navigator.clipboard.writeText(lead.draft); setCopied(true); }
              catch { setError("Select and copy the message manually."); }
            }}><Copy size={15}/>{copied ? "Copied" : "Copy draft"}</button>
          </details>}
        </div>}
        <details open={!lead}>
          <summary>Company & contact</summary>
          <div className="tr-form-grid">
            <label className="tr-wide">Company<input name="name" required maxLength={140} defaultValue={lead?.name}/></label>
            <label>Market<input name="market" maxLength={80} defaultValue={lead?.market} placeholder="UK"/></label>
            <label>Type<input name="segment" maxLength={80} defaultValue={lead?.segment} placeholder="Agency"/></label>
            <label className="tr-wide">Contact or application route<textarea rows={2} name="contact" maxLength={500} defaultValue={lead?.contact}/></label>
            <label className="tr-wide">Website or source<input name="url" type="url" maxLength={2000} defaultValue={lead?.url} placeholder="https://"/></label>
          </div>
        </details>
        <div className="tr-form-grid">
          <label>Stage<select value={stage} onChange={e => setStage(e.target.value as Stage)}>{stages.map(s => <option key={s}>{s}</option>)}</select></label>
          <label>Next date<input name="due" type="date" defaultValue={lead?.due}/></label>
          <label className="tr-wide">Next action<textarea rows={2} maxLength={1000} name="next" defaultValue={lead?.next}/></label>
        </div>
        {logging ? <div className="tr-log">
          <div className="tr-flex"><h3>Log activity</h3><button type="button" onClick={() => {setLogging(false);setStage(lead?.stage || "Research");}}>Discard activity</button></div>
          <div className="tr-form-grid">
            <label>Activity<select name="action" defaultValue="Note" onChange={e => {
              const action = e.target.value as Activity["action"];
              setStage(suggestedStage[action] ?? lead?.stage ?? "Research");
            }}>{actions.map(a => <option key={a}>{a}</option>)}</select></label>
            <label>Date<input type="date" name="date" required defaultValue={day} max={day}/></label>
            <label className="tr-wide">Channel<select name="channel" defaultValue="Other">{channels.map(c => <option key={c}>{c}</option>)}</select></label>
            <label className="tr-wide">Notes or message<textarea name="note" rows={3} maxLength={5000} placeholder="What happened? What did they say?"/></label>
          </div>
          <p>Check the stage and next date before saving. Notes don’t count as contact.</p>
        </div> : <button className="tr-outline" type="button" onClick={() => setLogging(true)}><Plus size={17}/>Log activity</button>}
        {lead && <div className="tr-history"><h3>Activity history</h3>
          {!lead.history.length && <p>No activity recorded.</p>}
          {lead.history.map((entry,i) => <article key={i}>
            <b>{entry.action} · {entry.channel}</b><small>{shortDate(entry.date)} · {entry.stage}</small>
            {entry.note && <p>{entry.note}</p>}
          </article>)}
        </div>}
      </div>
      <div className="tr-modal-foot">
        {error && <p className="tr-error" role="alert">{error}</p>}
        <div className="tr-flex"><button type="button" onClick={close} disabled={busy}>Cancel</button>
          <button className="tr-primary" disabled={busy}>{busy ? "Saving…" : logging ? "Save activity" : lead ? "Save changes" : "Create lead"}</button>
        </div>
      </div>
    </form>
  </dialog>;
}
