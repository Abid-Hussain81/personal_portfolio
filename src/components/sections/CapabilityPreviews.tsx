"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChevronDown, CircleCheck } from "lucide-react";
import { BookingCalendar, nextBookingDate } from "./BookingCalendar";

export function CapabilityTechnicalView({ children }: { children: ReactNode }) {
  return (
    <details className="capability-technical">
      <summary>Developer / Technical View <ChevronDown size={16} aria-hidden="true" /></summary>
      <div className="capability-technical-content">{children}</div>
    </details>
  );
}

const initialDates = { arrival: "2027-04-18", departure: "2027-04-21" };
const rooms = [
  { id: "garden", name: "Garden double", detail: "Queen bed · Breakfast included", rate: 128, reserved: ["2027-04-22", "2027-04-23"] },
  { id: "terrace", name: "Terrace suite", detail: "King bed · Private terrace", rate: 182, reserved: ["2027-04-23"] },
] as const;
const bookingSteps = ["Dates", "Room", "Review", "Done"] as const;
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const day = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

function BookingStaySummary({ stay, room, total }: { stay: string; room: string; total: string }) {
  return (
    <dl className="capability-booking-summary">
      <div><dt>Stay</dt><dd>{stay}</dd></div>
      <div><dt>Room</dt><dd>{room}</dd></div>
      <div><dt>Total</dt><dd>{total}</dd></div>
    </dl>
  );
}

export function BookingPreview() {
  const id = useId();
  const [dates, setDates] = useState(initialDates);
  const [step, setStep] = useState(0);
  const [roomId, setRoomId] = useState<string | null>(null);
  const navigation = useRef<HTMLOListElement>(null);
  const thankYou = useRef<HTMLHeadingElement>(null);
  const focusOnStepChange = useRef(false);
  const arrival = Date.parse(dates.arrival);
  const departure = Date.parse(dates.departure);
  const nights = (departure - arrival) / 86_400_000;
  const validDates = Number.isInteger(nights) && nights > 0;
  const available = validDates ? rooms.filter(room => !room.reserved.some(night => {
    const time = Date.parse(night);
    return time >= arrival && time < departure;
  })) : [];
  const room = available.find(item => item.id === roomId);
  const confirmed = step === bookingSteps.length - 1;
  const summary = room ? money.format(room.rate * nights) : "—";
  const stay = validDates ? day.format(arrival) + " – " + day.format(departure) : "Choose travel dates";
  const nightLabel = validDates ? nights + (nights === 1 ? " night" : " nights") : "Choose a departure after arrival.";
  const receipt = { stay: stay + " · " + nightLabel, room: room?.name ?? "Choose a room", total: summary };

  useEffect(() => {
    if (!focusOnStepChange.current) return;
    focusOnStepChange.current = false;
    const target = confirmed ? thankYou.current : navigation.current?.querySelector<HTMLButtonElement>('[aria-current="step"]');
    target?.focus({ preventScroll: true });
  }, [step, confirmed]);

  function goToStep(next: number) {
    if (next === step) return;
    focusOnStepChange.current = true;
    setStep(next);
  }

  function updateDate(field: keyof typeof dates, value: string) {
    setDates(previous => {
      if (field === "arrival" && value >= previous.departure) {
        return { arrival: value, departure: nextBookingDate(value) };
      }
      return { ...previous, [field]: value };
    });
    setRoomId(null);
  }

  function reset() {
    setDates(initialDates);
    setRoomId(null);
    goToStep(0);
  }

  return (
    <>
      <ol ref={navigation} className="capability-booking-steps" aria-label="Booking stages">
        {bookingSteps.map((label, index) => (
          <li key={label}>
            <button
              type="button"
              aria-current={index === step ? "step" : undefined}
              disabled={confirmed || index === 3 || (index === 1 && !validDates) || (index === 2 && !room)}
              onClick={() => goToStep(index)}
            >
              <span aria-hidden="true">{index + 1}</span>{label}
            </button>
          </li>
        ))}
      </ol>
      <div className="capability-pane-stack capability-booking-body">
        <div role="group" aria-label="Travel dates" aria-hidden={step !== 0} inert={step !== 0}>
          <BookingCalendar dates={dates} onSelect={updateDate} />
          <p className="capability-stay-note" aria-live="polite">
            {nightLabel}
          </p>
        </div>
        <div role="group" aria-label="Room availability" aria-hidden={step !== 1} inert={step !== 1}>
          <p className="capability-stay-note" aria-live="polite">
            {available.length ? available.length + (available.length === 1 ? " room available" : " rooms available") : "No rooms available. Try a different date range."}
          </p>
          <fieldset className="capability-room-list">
            <legend className="sr-only">Available rooms</legend>
            {available.map(option => (
              <label className="capability-room" key={option.id}>
                <input type="radio" name={id} checked={roomId === option.id} onChange={() => setRoomId(option.id)} />
                <span><strong>{option.name}</strong><small>{option.detail}</small></span>
                <strong>{money.format(option.rate)}<small> / night</small></strong>
              </label>
            ))}
          </fieldset>
        </div>
        <div role="group" aria-label="Booking summary" aria-hidden={step !== 2} inert={step !== 2}>
          <BookingStaySummary {...receipt} />
        </div>
        {confirmed && (
          <div className="capability-thank-you" role="group" aria-labelledby={id + "-thank-you"}>
            <div className="capability-thank-you-heading">
              <CircleCheck size={26} aria-hidden="true" />
              <div>
                <h5 id={id + "-thank-you"} ref={thankYou} tabIndex={-1}>Thank you for booking!</h5>
                <p>Your sample reservation is confirmed.</p>
              </div>
            </div>
            <BookingStaySummary {...receipt} />
          </div>
        )}
      </div>
      <div className="capability-booking-actions">
        {!confirmed && <button type="button" className="capability-quiet-button" disabled={step === 0} onClick={() => goToStep(step - 1)}>Back</button>}
        <button
          type="button"
          className="capability-primary-button"
          disabled={(step === 0 && !validDates) || (step === 1 && !room)}
          onClick={confirmed ? reset : () => goToStep(step + 1)}
        >
          {["Check availability", "Review booking", "Confirm booking", "Start over"][step]}
        </button>
      </div>
    </>
  );
}

const endpoints = {
  "/events": {
    label: "Send an event",
    method: "POST",
    status: "202 Accepted",
    message: "The workflow accepted the event and queued it for processing.",
    body: { eventId: "evt_demo_014", status: "queued" },
  },
  "/events/evt_demo_014": {
    label: "Check delivery status",
    method: "GET",
    status: "200 OK",
    message: "The event was processed and a test notification receipt was recorded.",
    body: { eventId: "evt_demo_014", status: "processed", receipt: "recorded" },
  },
} as const;

const apiResponses = {
  healthy: { label: "Normal service", error: null },
  unavailable: {
    label: "Service outage",
    status: "503 Unavailable",
    error: { code: "SERVICE_UNAVAILABLE", retryAfter: 30 },
    message: "The workflow is temporarily unavailable. Try the same request again in 30 seconds.",
  },
  limited: {
    label: "Busy service",
    status: "429 Too Many Requests",
    error: { code: "RATE_LIMIT", retryAfter: 60 },
    message: "The workflow has reached its rate limit. Wait 60 seconds before retrying.",
  },
} as const;

type Endpoint = keyof typeof endpoints;
type Scenario = keyof typeof apiResponses;

function JsonResponse({ value }: { value: object }) {
  const tokens = JSON.stringify(value, null, 2).split(/("(?:[^"\\]|\\.)*"|\b\d+\b)/g);

  return (
    <pre className="capability-json" tabIndex={0} aria-label="JSON response"><code>
      {tokens.map((token, index) => {
        const color = token.startsWith('"') ? (tokens[index + 1]?.startsWith(":") ? "key" : "string") : /^\d+$/.test(token) ? "number" : undefined;
        return <span key={index} data-token={color}>{token}</span>;
      })}
    </code></pre>
  );
}

export function WebhookPreview({ children }: { children: ReactNode }) {
  const [endpoint, setEndpoint] = useState<Endpoint>("/events");
  const [scenario, setScenario] = useState<Scenario>("healthy");
  const [pending, setPending] = useState(false);
  const [response, setResponse] = useState({ endpoint, scenario });
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const result = apiResponses[response.scenario];
  const request = endpoints[response.endpoint];
  const displayedEndpoint = pending ? endpoint : response.endpoint;

  useEffect(() => () => clearTimeout(timer.current), []);

  function runRequest() {
    if (pending) return;
    setPending(true);
    timer.current = setTimeout(() => {
      setResponse({ endpoint, scenario });
      setPending(false);
    }, 650);
  }

  return (
    <>
      <div className="capability-request-fields">
        <label>
          Request
          <select value={endpoint} disabled={pending} onChange={event => setEndpoint(event.target.value as Endpoint)}>
            {(Object.keys(endpoints) as Endpoint[]).map(path => (
              <option value={path} key={path}>{endpoints[path].label}</option>
            ))}
          </select>
        </label>
        <label>
          Try a scenario
          <select value={scenario} disabled={pending} onChange={event => setScenario(event.target.value as Scenario)}>
            {(Object.keys(apiResponses) as Scenario[]).map(key => (
              <option value={key} key={key}>{apiResponses[key].label}</option>
            ))}
          </select>
        </label>
        <button type="button" className="capability-primary-button" aria-disabled={pending} onClick={runRequest}>
          {pending ? "Sending…" : "Run request"}
        </button>
      </div>
      <p className="capability-result" role="status">
        {pending ? "Waiting for the simulated response…" : result.error ? result.message : request.message}
      </p>
      <CapabilityTechnicalView>
        <div className="capability-response-heading">
          <code>{endpoints[displayedEndpoint].method} {displayedEndpoint}</code>
          <span data-status={pending ? "pending" : result.error ? "error" : "success"}>
            {pending ? "Waiting for response" : result.error ? result.status : request.status}
          </span>
        </div>
        <div className="capability-response" aria-busy={pending}>
          {pending ? <p>Sending simulated request…</p> : <JsonResponse value={result.error ?? request.body} />}
        </div>
        {children}
      </CapabilityTechnicalView>
    </>
  );
}

const sampleQuestions = [
  {
    label: "Return window",
    question: "How long do I have to return an item?",
    answer: "You can return unused items within 30 days of delivery with proof of purchase.",
    source: "Unused items are eligible for return within 30 days of delivery. Proof of purchase is required.",
  },
  {
    label: "Refund timing",
    question: "When will I get my refund?",
    answer: "Once the store approves your return, allow five to ten business days for the refund.",
    source: "Approved returns are refunded to the original payment method within five to ten business days.",
  },
  {
    label: "Gift exchanges",
    question: "Can I exchange a gift without a receipt?",
    answer: "The sample policy doesn’t cover gift exchanges without a receipt. Ask the store for help.",
    source: null,
  },
] as const;

export function DocumentAssistantPreview() {
  const [active, setActive] = useState(0);
  const selected = sampleQuestions[active];

  return (
    <>
      <div className="capability-segmented" role="group" aria-label="Sample document questions">
        {sampleQuestions.map(({ label }, index) => (
          <button key={label} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
            {label}
          </button>
        ))}
      </div>
      <div className="capability-result capability-document-result" aria-live="polite">
        <strong>{selected.question}</strong>
        <p>{selected.answer}</p>
        {selected.source && (
          <blockquote>
            <cite>Sample returns policy, p. 1</cite>
            <p>{selected.source}</p>
          </blockquote>
        )}
      </div>
    </>
  );
}
