export const capabilityDemos = [
  {
    id: "document-assistant",
    title: "Get answers from your documents",
    description: "Try a sample of Folio, my PDF assistant. Ask about a returns policy and see the source behind an answer, or what happens when the document doesn’t cover your question.",
    preview: "Ask a sample question",
    architecture: {
      flow: [
        { title: "Index the document", detail: "Split PDFs into passages and embed them with their page references." },
        { title: "Retrieve relevant passages", detail: "Search for text that matches the meaning of the question." },
        { title: "Answer from the source", detail: "Give Gemini the passages to work from and decline when there isn’t enough evidence." },
      ],
      stack: ["FastAPI", "Text embeddings", "Pinecone", "Gemini"],
    },
  },
  {
    id: "webhook",
    title: "Connect apps with webhooks",
    description: "Send a sample event or check its delivery status. See how an app can respond when a workflow is accepted, rate-limited, or temporarily unavailable.",
    preview: "Webhook delivery",
    architecture: {
      flow: [
        { title: "Send the event", detail: "Send an event ID that the receiving workflow can use to recognize repeat deliveries." },
        { title: "Read the response", detail: "Distinguish an accepted event from a rate limit or service outage." },
        { title: "Retry with the same ID", detail: "Keep the event ID stable so a retry can update the same delivery instead of creating a duplicate." },
      ],
      stack: ["Webhooks", "HTTP status codes", "JSON fixtures"],
    },
  },
  {
    id: "booking",
    title: "Direct hotel booking",
    description: "Choose dates, compare available rooms, and review the stay total before confirming a sample reservation.",
    preview: "Book a stay",
    architecture: {
      flow: [
        { title: "Collect dates", detail: "Validate the date range and keep the selection between steps." },
        { title: "Match availability", detail: "Filter rooms by booked nights and calculate the stay total." },
        { title: "Confirm the selection", detail: "Carry the chosen room, dates and total into the confirmation." },
      ],
      stack: ["Next.js", "React state", "TypeScript"],
    },
  },
] as const;

export type CapabilityDemo = (typeof capabilityDemos)[number];
