import type { BlogPost } from "@/data/blog";

export const reactHotelAvailabilitySearch: BlogPost = {
  id: "react-hotel-availability-search",
  slug: "react-hotel-availability-search",
  title: "React hotel availability search states and retries",
  excerpt: "Build a React room search that distinguishes loading, sold-out and failed requests, retries the same stay, and ignores results for old dates.",
  content: "A guest changes a two-night stay to three nights. The three-night search finishes first and finds no rooms. A moment later, the slower two-night search returns a double room. That’s a race condition. If React displays the stale response beside the new dates, the guest can select a rate for the wrong stay. Here’s how to keep each result attached to the search that produced it.",
  category: "Tutorial",
  date: "2026-12-06T14:46:00+05:00",
  updatedAt: "2026-12-06T23:34:00+05:00",
  readTime: "5 min read",
  featured: true,
  image: "/blog/covers/react-hotel-availability-search.png",
  imageAlt: "A three-night search finishes first with no rooms. The interface ignores the room returned later for the original two-night search.",
  author: "Abid Hussain",
  published: true,
  sections: [
    {
      heading: "Decide what an empty room list means",
      paragraphs: [
        "On a travel platform, I used GraphQL to load hotel details and check room availability before checkout. A property description and a room offer answer different questions. Seeing the hotel’s name and photos tells a guest they have the right property. It takes a successful inventory check to say which offers match their stay.",
        "For this example, the application’s availability adapter returns a list of bookable offers for one property, date range and occupancy. It rejects failed or incomplete checks. The interface can then give the guest a specific next action for each outcome.",
      ],
      items: [
        "Before the first search, ask for dates and guests. Keep the empty-results message hidden.",
        "While checking inventory, repeat the selected dates beside a short progress message. Remove selection buttons for the previous stay.",
        "After a successful search with zero offers, say “No rooms match this stay” and offer to edit the search. Other dates, room combinations or rates may still be available.",
        "After a failed check, keep the dates and guest counts. Offer “Try again” for that same search.",
      ],
      links: [{ label: "My hotel details and availability work", href: "/projects#hotel-details-and-availability" }],
    },
    {
      heading: "Give each search its own lifetime",
      paragraphs: [
        "This small JavaScript helper starts one request. Its return value cancels that search. Passing the signal to the loader lets fetch stop unnecessary work. Checking the signal before updating the view also protects against a loader that completes after cancellation.",
        "The loader supplies normalized offers with an id and a label. When adapting fetch, check the HTTP status before reading results. For GraphQL, also inspect the operation’s errors and availability data. When inventory is missing because the supplier failed, let the loader reject so the retry action stays available.",
      ],
      code: `export function startRoomSearch(query, loadRooms, publish) {
  const controller = new AbortController();
  const { signal } = controller;
  publish({ kind: "loading" });

  async function run() {
    try {
      const rooms = await loadRooms(query, signal);
      if (signal.aborted) return;
      if (!Array.isArray(rooms)) throw new Error("Missing inventory");

      publish(rooms.length ? { kind: "ready", rooms } : { kind: "empty" });
    } catch {
      if (!signal.aborted) publish({ kind: "error" });
    }
  }

  void run();
  return () => controller.abort();
}`,
      links: [
        { label: "React’s guidance on fetching data with Effects", href: "https://react.dev/reference/react/useEffect#fetching-data-with-effects" },
        { label: "Fetch response handling and cancellation on MDN", href: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch" },
      ],
    },
    {
      heading: "Retry the dates the guest actually submitted",
      paragraphs: [
        "Keep the editable form values separate from the last submitted query. Build a query string from the property, check-in, check-out and occupancy, including child ages when the supplier requires them. Mount the results component only after submission and pass that same string as its React key and its query prop. A changed key immediately clears the old room buttons.",
        "Here is the results component. Import the helper above and pass loadRooms as a stable function, such as an adapter declared outside the parent component. The retry button increments an attempt counter. Each attempt asks for the last submitted stay, even if the guest has started editing the form.",
      ],
      code: `import { useEffect, useState } from "react";
import { startRoomSearch } from "./startRoomSearch";

export function RoomResults({ query, loadRooms, editDates, selectRoom }) {
  const [view, setView] = useState({ kind: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => startRoomSearch(query, loadRooms, setView),
    [query, loadRooms, attempt]);

  if (view.kind === "loading") return <p role="status">Checking rooms…</p>;
  if (view.kind === "error") return (
    <div><p role="alert">We couldn’t check these dates.</p>
      <button type="button" onClick={() => setAttempt(n => n + 1)}>Try again</button>
    </div>
  );
  if (view.kind === "empty") return (
    <div><p role="status">No rooms match this stay.</p>
      <button type="button" onClick={editDates}>Edit dates</button>
    </div>
  );
  return <ul>{view.rooms.map(room =>
    <li key={room.id}>
      <button type="button" onClick={() => selectRoom(room)}>{room.label}</button>
    </li>
  )}</ul>;
}`,
    },
    {
      heading: "Reproduce the cases that make a room search look broken",
      paragraphs: [
        "Use a mock loader with two promises you can resolve independently. Checking only a fast successful response misses the bug from the opening example. These cases also make a useful acceptance test when a booking supplier or frontend library changes.",
      ],
      items: [
        "Start search A, change the dates, then start B. Resolve B with an empty list, then resolve A with a room. B’s empty state should stay on screen.",
        "Reject a check, click Try again and resolve the retry with a room. Verify that both attempts used the same dates and guests.",
        "Return a malformed inventory response. The guest should see the retry action. Reserve the empty state for a successful answer.",
        "Select a room and change the dates again. Clear the selected offer before advancing to checkout. The new stay needs its own availability check.",
      ],
      links: [
        { label: "Try the portfolio’s sample direct booking flow", href: "/#booking-demo" },
        { label: "Recheck a room’s price and availability before checkout", href: "/blog/hotel-booking-price-recheck" },
        { label: "Get help integrating a hotel availability API", href: "/services/api-integration" },
      ],
    },
  ],
  faqs: [
    {
      question: "How do you cancel stale API requests in React?",
      answer: "Pass an AbortController signal to fetch and call abort in the Effect’s cleanup. Check the signal again before updating state, especially if your loader can finish after cancellation.",
    },
    {
      question: "Should a failed availability request show an empty room list?",
      answer: "Show a retry action and keep the dates and guests. Show an empty room list only after a successful check returns no offers. That’s when editing the dates or occupancy can help.",
    },
  ],
};
