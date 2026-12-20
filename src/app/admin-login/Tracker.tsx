"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, CalendarClock, Check, ChevronRight, Clock3, Database, LockKeyhole, LogOut, MessagesSquare, Plus, Search, Send, UsersRound } from "lucide-react";
import { BrandMark } from "@/components/layout/BrandMark";
import { channels, dueForReview, lastContact, shortDate, stages, today, type Lead } from "./model";
import LeadEditor from "./LeadEditor";

type Snapshot = { leads: Lead[]; local: boolean };

class ApiError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

async function request<T>(data?: object): Promise<T> {
  const response = await fetch("/admin-login/api", {
    cache: "no-store",
    ...(data ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) } : {}),
  });
  const result = await response.json();
  if (!response.ok) throw new ApiError(response.status, result.error);
  return result;
}

function brand() {
  return <div className="tr-brand"><BrandMark /> AabiDev</div>;
}

export default function Tracker() {
  const [snapshot, setSnapshot] = useState<Snapshot>();
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    request<Snapshot>().then(data => { if (active) setSnapshot(data); }).catch(err => {
      if (active && err.status !== 401) setError("Unable to load the tracker. Please try again.");
    }).finally(() => { if (active) setBusy(false); });
    const restored = (event: PageTransitionEvent) => { if (event.persisted) window.location.reload(); };
    window.addEventListener("pageshow", restored);
    return () => { active = false; window.removeEventListener("pageshow", restored); };
  }, []);

  useEffect(() => {
    if (!snapshot) return;
    const checkSession = () => {
      if (document.hidden) return;
      request({ op: "check" }).catch(err => { if (err.status === 401) setSnapshot(undefined); });
    };
    const timer = window.setInterval(checkSession, 300000);
    document.addEventListener("visibilitychange", checkSession);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", checkSession);
    };
  }, [snapshot]);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const password = new FormData(event.currentTarget).get("password");
    setBusy(true);
    setError("");
    try {
      await request({ op: "login", password });
      setSnapshot(await request<Snapshot>());
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Connection failed. Please try again.");
    } finally { setBusy(false); }
  }

  async function logout() {
    try {
      await request({ op: "logout" });
      setSnapshot(undefined);
      setError("");
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) setSnapshot(undefined);
      else window.alert("Unable to sign out. Check your connection and retry.");
    }
  }

  async function save(data: object) {
    try {
      const { lead } = await request<{lead: Lead}>({ ...data, op: "save" });
      setSnapshot(old => old && { ...old, leads: [lead, ...old.leads.filter(item => item.id !== lead.id)] });
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setSnapshot(undefined);
        setError("Session expired. Sign in to continue.");
      }
      throw err;
    }
  }

  return <div className="tr">
    {snapshot ? <Dashboard {...snapshot} logout={logout} save={save} /> :
      <div className="tr-auth">
        <form onSubmit={login} className="tr-panel">
          {brand()}
          <div className="tr-lock"><LockKeyhole size={23}/></div>
          <h1>Private workspace</h1>
          <p>Sign in to manage your outreach.</p>
          <label>Admin password<input name="password" autoComplete="current-password" type="password" required maxLength={512}/></label>
          {error && <p className="tr-error" role="alert">{error}</p>}
          <button className="tr-primary" disabled={busy}>{busy ? "Checking…" : "Sign in"} <ArrowUpRight size={17}/></button>
        </form>
      </div>}
  </div>;
}

function Dashboard({ leads, local, logout, save }: Snapshot & { logout: () => void; save: (data: object) => Promise<void> }) {
  const [editor, setEditor] = useState<Lead | "new">();
  const [query, setQuery] = useState("");
  const [stage, setStage] = useState("");
  const [market, setMarket] = useState("");
  const [segment, setSegment] = useState("");
  const [view, setView] = useState(0);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [date, setDate] = useState("");
  const [channel, setChannel] = useState("");
  const [notice, setNotice] = useState("");
  const day = today();
  const sorted = [...leads].sort((a,b) => (lastContact(b)?.date || "").localeCompare(lastContact(a)?.date || "") ||
    (a.grade || "Z").localeCompare(b.grade || "Z") || a.name.localeCompare(b.name));
  const due = leads.filter(l => dueForReview(l, day)).sort((a,b) => a.due.localeCompare(b.due));
  const recent = leads.flatMap(lead => lead.history.map(event => ({ lead, event }))).sort((a,b) => b.event.date.localeCompare(a.event.date));
  const upcoming = leads.filter(l => l.due && !["Won","Closed","Do not contact"].includes(l.stage)).sort((a,b) => a.due.localeCompare(b.due));
  const history = recent.filter(({lead,event}) => (!date || date === event.date) &&
    (!channel || channel === event.channel) &&
    [lead.name, event.note, event.action].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  const metrics = [
    { label: "All prospects", icon: UsersRound, rows: sorted },
    { label: "Contacted", icon: Send, rows: sorted.filter(l => lastContact(l)) },
    { label: "Replied", icon: MessagesSquare, rows: sorted.filter(l => l.history.some(e => e.action === "Reply")) },
    { label: "Follow-ups due", icon: CalendarClock, rows: due },
  ];
  const filtered = metrics[view].rows.filter(l => (!stage || l.stage === stage) &&
    (!market || l.market === market) && (!segment || l.segment === segment) &&
    [l.name,l.market,l.contact,l.next,l.segment,l.url].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  function reset(index = 0) {
    setHistoryOpen(false); setDate(""); setChannel("");
    setView(index); setStage(""); setQuery(""); setMarket(""); setSegment("");
  }
  function open(lead: Lead | "new") { setNotice(""); setEditor(lead); }
  const unique = (key: "market" | "segment") => [...new Set(leads.map(l => l[key]).filter(Boolean))].sort();
  return <>
    <header><div className="tr-wrap tr-flex">
      {brand()}<div className="tr-flex tr-user"><span><Database size={14}/>{local ? "Local data" : "Firestore"}</span>
        <button onClick={logout}><LogOut size={16}/>Sign out</button></div>
    </div></header>
    <div className="tr-wrap tr-body">
      <div className="tr-flex tr-head">
        <div><div className="tr-kicker">{shortDate(day)} · PKT</div><h1>Outreach tracker</h1></div>
        <button className="tr-primary" onClick={() => open("new")}><Plus size={18}/>Add lead</button>
      </div>
      <div className="tr-metrics">
        {metrics.map(({label,icon: Icon,rows}, i) => <button key={label} aria-pressed={!historyOpen && i === view} onClick={() => reset(i)}>
          <span>{label}</span><strong>{rows.length}</strong><i><Icon size={19}/></i>
        </button>)}
      </div>
      {notice && <p role="status" className="tr-notice"><Check size={16}/>{notice}</p>}
      <div className="tr-grid">
        <section className="tr-panel tr-list">
          <div className="tr-flex"><h2>{historyOpen ? "Activity" : view ? metrics[view].label : "Pipeline"} <small>{historyOpen ? history.length : filtered.length}</small></h2>
            <button onClick={() => { reset(); setHistoryOpen(!historyOpen); }}>{historyOpen ? "Back to pipeline" : "Activity log"}<ChevronRight size={16}/></button>
          </div>
          {historyOpen ? <>
            <div className="tr-filters tr-history-filters">
              <label><Search size={16}/><input type="search" aria-label="Search activity" placeholder="Company, action or notes" value={query} onChange={e => setQuery(e.target.value)}/></label>
              <input type="date" aria-label="Activity date" max={day} value={date} onChange={e => setDate(e.target.value)}/>
              <select aria-label="Activity channel" value={channel} onChange={e => setChannel(e.target.value)}>
                <option value="">All channels</option>{channels.map(c => <option key={c}>{c}</option>)}
              </select>
              <button onClick={() => {setQuery(""); setChannel(""); setDate("");}}>Clear</button>
            </div>
            {history.map(({lead,event},i) => <button key={i} className="tr-event" onClick={() => open(lead)}>
              <small>{shortDate(event.date)} · {event.channel}</small>
              <b>{lead.name} · {event.action}</b>
              {event.note && <span>{event.note}</span>}
            </button>)}
            {!history.length && <p className="tr-empty">{recent.length ? "No matching activity." : "Log an activity on a lead to see it here."}</p>}
          </> : <>
          <div className="tr-filters">
            <label><Search size={16}/><input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search leads" aria-label="Search leads"/></label>
            <select value={stage} onChange={e => setStage(e.target.value)} aria-label="Stage"><option value="">All stages</option>{stages.map(v => <option key={v}>{v}</option>)}</select>
            <select value={market} onChange={e => setMarket(e.target.value)} aria-label="Market"><option value="">Markets</option>{unique("market").map(v => <option key={v}>{v}</option>)}</select>
            <select value={segment} onChange={e => setSegment(e.target.value)} aria-label="Segment"><option value="">All types</option>{unique("segment").map(v => <option key={v}>{v}</option>)}</select>
          </div>
          <div className="tr-row tr-labels"><span>Company</span><span>Stage</span><span>Last contact</span><span>Next date</span></div>
          {filtered.map(lead => {
            const last = lastContact(lead);
            return <button key={lead.id} className="tr-row" onClick={() => open(lead)}>
              <span className="tr-company"><b>{lead.name}</b><small>{[lead.market,lead.segment].filter(Boolean).join(" · ")}</small></span>
              <span className="tr-pill" data-stage={lead.stage}>{lead.stage}</span>
              <span><em>Last contact </em>{last ? shortDate(last.date) : "No contact"}{last && <small>{last.channel}</small>}</span>
              <span className={dueForReview(lead,day) ? "tr-due" : ""}><em>Next date </em>{shortDate(lead.due)}</span>
              <ChevronRight size={16}/>
            </button>;
          })}
          {!filtered.length && <p className="tr-empty">No leads in this view.</p>}
          </>}
        </section>
        <aside>
          <section className="tr-panel"><h2><CalendarClock size={19}/>Next up</h2>
            {upcoming.slice(0,5).map(l =>
              <button key={l.id} onClick={() => open(l)}><small className={dueForReview(l,day) ? "tr-due" : ""}>{shortDate(l.due)}</small><b>{l.name}</b>{l.next || "Review prospect"}</button>)}
            {!upcoming.length && <p>No upcoming tasks.</p>}
          </section>
          <section className="tr-panel"><h2><Clock3 size={19}/>Recent activity</h2>
            {recent.slice(0,6).map(({lead,event},i) => <button key={i} onClick={() => open(lead)}><small>{shortDate(event.date)}</small><b>{lead.name}</b>{event.action} · {event.channel}</button>)}
            {!recent.length && <p>Open a lead to log your first conversation.</p>}
          </section>
        </aside>
      </div>
    </div>
    {editor && <LeadEditor lead={editor === "new" ? undefined : editor} close={() => setEditor(undefined)}
      save={async data => { await save(data); if (editor === "new") reset(); setNotice("Lead saved"); setEditor(undefined); }} />}
  </>;
}
