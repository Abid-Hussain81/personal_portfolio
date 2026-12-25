import type { ServiceLandingSlug } from "@/data/service-landings";
import type { InquiryTopic } from "@/lib/companion-inquiry";

export type ServiceLandingContent = {
  seoTitle?: string;
  description: string;
  intro: string;
  sections: ReadonlyArray<{ heading: string; body: string }>;
  inquiry?: { title: string; action: string; topic: InquiryTopic };
  ctaDescription: string;
  relatedLinks: ReadonlyArray<{ href: string; label: string }>;
};

export const serviceLandingContent = {
  "saas-mvp-development": {
    description:
      "Turn a prototype into a paid SaaS MVP in two weeks. See the scope, launch requirements and handoff for a Next.js app with sign-in and Stripe checkout.",
    intro:
      "If you still have to walk every new customer through your prototype, start with one task they can do on their own. I can build and deploy that first paid version in two weeks once we agree on the scope and access is ready.",
    sections: [
      {
        heading: "What fits in two weeks?",
        body: "One type of customer, one core task and one paid plan. For example, a consultant can sign up, subscribe, create a quote and find it again in a dashboard. Team permissions, data migrations and custom integrations need a separate estimate.",
      },
      {
        heading: "Before we start",
        body: "We agree on what a customer should be able to do and how we’ll test it. The two weeks start when your content, design direction, hosting access and approved Stripe account are ready. I’ll ask you to review the first preview during week one. Delayed feedback or added features can move the launch date.",
      },
      {
        heading: "Week one — try the core workflow",
        body: "I build the main screens in Next.js, add sign-in with Clerk and save each customer’s work in Postgres. You get a preview to try on your phone and desktop. In the quote example, you can create a quote, sign out and come back to edit it.",
      },
      {
        heading: "Week two — take payments and launch",
        body: "I connect Stripe Checkout to your plan and tie access to the subscription status. We test successful and declined payments, then check that a returning customer can pick up where they left off. I deploy the app and hand over the code and a short guide to running it.",
      },
    ],
    inquiry: { title: "Will your MVP fit in two weeks?", action: "Discuss my MVP", topic: "saas" },
    ctaDescription:
      "Tell me who will pay, what they need to do and when you want to launch. I’ll suggest what fits in the first release and what can wait.",
    relatedLinks: [
      { href: "/services/payment-gateway-integration", label: "Plan checkout and subscriptions" },
      { href: "/projects#supplier-invoice-auditor", label: "See a focused workflow in the invoice auditor demo" },
      { href: "/services/api-integration", label: "Connect an external service" },
    ],
  },
  "payment-gateway-integration": {
    description:
      "Integrate Stripe or Payzone with your app. Fix orders stuck on pending, handle payment retries and keep SaaS access in sync with Stripe subscriptions.",
    intro:
      "Your customer has a payment receipt, but your app still says “pending.” I connect checkout to your order, booking or subscription so customers know what happened and your team can resolve a mismatch before asking anyone to pay again.",
    sections: [
      {
        heading: "One-time payments for orders and bookings",
        body: "I check what your Stripe or Payzone account supports, then connect each checkout to an order. For travel platforms, I track payment and supplier confirmation separately so a paid reservation that still needs confirmation is visible to your team.",
      },
      {
        heading: "Paid, but still pending",
        body: "A customer might close the tab before returning to your site. I verify signed Stripe webhooks on the server and check the latest payment status when updates arrive out of order. Your team can match the payment reference to the order and see what still needs attention.",
      },
      {
        heading: "Retries without a second charge",
        body: "If checkout times out, I check the original payment before offering another attempt. For Stripe requests, I reuse an idempotency key when retrying the same operation. I also test double clicks and repeated notifications so one payment doesn’t trigger fulfilment twice.",
      },
      {
        heading: "Subscription renewals and access",
        body: "When a renewal fails, customers need a way to update their payment method. We agree on a grace period and when access should end. I connect your app to Stripe Billing and test failed renewals, recovered payments and cancellations against those rules.",
      },
    ],
    inquiry: { title: "Where does checkout break down?", action: "Discuss my checkout", topic: "payments" },
    ctaDescription:
      "Tell me which gateway you use, what the customer sees and what your app records. Leave out card details, customer data and API keys.",
    relatedLinks: [
      { href: "/services/saas-mvp-development", label: "Launch a paid SaaS MVP" },
      { href: "/services/booking-engine-integration", label: "Connect payments to a booking flow" },
      { href: "/services/api-integration", label: "Troubleshoot an API integration" },
    ],
  },
  "hotel-website-design": {
    seoTitle: "Hotel Website Design & Direct Booking",
    description:
      "Hotel website design for boutique hotels and resorts: mobile-friendly room pages and direct booking with your existing booking engine.",
    intro:
      "I build websites for independent hotels, boutique hotels and resorts that help guests compare rooms and check availability on their phones. Keep your existing booking engine where it works, and make the path to a direct reservation clearer.",
    sections: [
      {
        heading: "Mobile-first design for hotels and resorts",
        body: "I design around the decisions guests make on a small screen, from finding the property and understanding its amenities to choosing a room. Clear navigation and usable touch controls help guests move through the site even on a slower connection.",
      },
      {
        heading: "Room pages guests can compare",
        body: "Give each room type a dedicated page with a photo gallery, occupancy, bed setup, and what is included. A consistent layout helps guests compare rooms and gives hotel staff a clear place to update details.",
      },
      {
        heading: "A clear path to direct booking",
        body: "Place a visible Check Availability button where guests are ready to act. When your reservation system supports it, I can carry dates or the selected room into booking so guests can pick up where they left off.",
      },
      {
        heading: "Hotel website redesign and booking handoff",
        body: "You do not necessarily need a new reservation system. I can review your current room pages, mobile navigation and Book Now links, then scope a redesign or a smaller improvement around the existing booking engine. API access and the provider’s supported features determine which steps can be integrated.",
      },
      {
        heading: "Launch and handover",
        body: "Before starting, we agree on the pages, room content, booking provider, and access you will supply. We review a responsive preview, check the path into booking, and hand over the agreed changes so your team can maintain the website.",
      },
      {
        heading: "Multilingual pages and rate display",
        body: "I can set up language-specific pages and navigation for the translations you supply. When your booking system supports multiple currencies, I can display available rates and show which currency guests will pay in before checkout.",
      },
    ],
    ctaDescription:
      "Share your hotel or agency website. I’ll review three areas: how guests compare rooms on a phone, page speed, and the path to starting a direct reservation. You’ll receive practical observations and suggested next steps by email.",
    relatedLinks: [
      { href: "/blog/hotel-website-design-cost", label: "Compare hotel website design and booking integration costs" },
      { href: "/blog/hotel-direct-booking-mobile-checklist", label: "Check why hotel website visits aren’t turning into bookings" },
      { href: "/services/booking-engine-integration", label: "Integrate a hotel booking engine" },
      { href: "/services/hotel-website-speed-optimization", label: "Improve website speed" },
      { href: "/projects", label: "View hotel and travel-tech projects" },
    ],
  },
  "booking-engine-integration": {
    seoTitle: "Hotel Booking Engine Integration & Checkout Fixes",
    description:
      "Connect your hotel website to a compatible booking engine or fix mobile checkout, room availability, rate changes and supplier API handoffs.",
    intro:
      "When a room price changes at checkout, guests need to know why. I help hotels and travel agencies connect live availability, keep dates and guest counts through checkout, and recheck the rate before payment where the supplier allows it.",
    sections: [
      {
        heading: "Direct booking flow development",
        body: "A custom checkout can fit your site’s design and keep room selection, rate details, and confirmation in one flow when your engine offers the required API access. If your provider offers an iframe, I can review how guests reach it and make the handoff clearer on mobile.",
      },
      {
        heading: "PMS and channel manager integration",
        body: "I review how your property management system, channel manager, and booking engine share rates, availability, and reservations. Your provider’s API access and supported operations determine which steps the website can handle.",
      },
      {
        heading: "TravelgateX API development",
        body: "I collaborated on a TravelgateX integration, using GraphQL to fetch hotel details and check room availability before checkout. I can help travel-tech teams map supplier responses to booking interfaces and handle availability changes before a guest confirms.",
      },
      {
        heading: "Fix one booking workflow",
        body: "If your existing booking flow is failing, start with the affected step. I can reproduce a problem such as lost dates, stale availability, or an unclear rate change, agree on a focused fix, and deliver tested changes with review notes or handover. The booking provider’s access and supported operations determine the scope.",
      },
      {
        heading: "Working with hotel website agencies",
        body: "I can support your team on a specific React or Next.js booking feature under your brand, using your existing repository and review process. I’ll clarify dependencies before implementation and hand back tested changes without replacing your current tools.",
      },
      {
        heading: "Reduce checkout friction",
        body: "Keep the selected dates and room in view, show taxes and fees before payment, and help guests recover if a rate expires or a room becomes unavailable. Tracking drop-off by step helps you see where guests leave and whether changes improve booking completion.",
      },
    ],
    ctaDescription:
      "Share your website. I’ll look at the room selection-to-checkout path on mobile, the handoff to your booking engine, and how clearly it shows dates, availability and price. You’ll receive observations and suggested next steps by email.",
    relatedLinks: [
      { href: "/blog/hotel-direct-booking-mobile-checklist", label: "Test your mobile booking flow in five steps" },
      { href: "/services/api-integration", label: "Explore API integration for booking workflows" },
      { href: "/services/payment-gateway-integration", label: "Connect a payment gateway to your checkout" },
      { href: "/blog/hotel-booking-price-recheck", label: "How to recheck room rates before checkout" },
      { href: "/services/hotel-website-design", label: "Design a hotel website around direct booking" },
      { href: "/projects", label: "View hotel and travel-tech projects" },
    ],
  },
  "hotel-website-speed-optimization": {
    description:
      "Improve Core Web Vitals for your hotel website with faster room imagery, responsive booking controls, and Next.js and React performance tuning.",
    intro:
      "I find what slows down image-heavy hotel and resort websites and prioritize fixes on the pages guests use to explore rooms, check availability, and book.",
    sections: [
      {
        heading: "Faster hotel and resort galleries",
        body: "Serve room and resort photos in sizes suited to the guest’s screen, compress them, and reserve space so the layout stays stable as images load. Prioritize the main image and defer gallery items that are farther down the page.",
      },
      {
        heading: "Next.js and React performance tuning",
        body: "I look for heavy client-side JavaScript, late-loading fonts, and third-party scripts that delay the page or its booking controls. Changes can include reducing JavaScript, deferring nonessential widgets, and reviewing how frequently used assets are cached.",
      },
      {
        heading: "Core Web Vitals for hotels",
        body: "I use Lighthouse and Google PageSpeed Insights to diagnose loading, responsiveness, and layout shifts, then review real-user data when available. Google uses Core Web Vitals in its ranking systems alongside other signals, including the relevance of the page.",
      },
      {
        heading: "A faster path to booking on mobile",
        body: "A responsive mobile site can make it easier for guests to compare rooms and finish booking. I focus on the screens guests use before checkout and compare performance and booking completion before and after changes when analytics are available.",
      },
    ],
    ctaDescription:
      "Share your website and I’ll look for the images, scripts, or booking widgets with the biggest impact on the mobile experience.",
    relatedLinks: [
      { href: "/services/hotel-website-design", label: "Explore custom hotel website design" },
      { href: "/services/booking-engine-integration", label: "Improve your direct booking flow" },
      { href: "/projects", label: "View hotel and travel-tech projects" },
    ],
  },
} satisfies Record<ServiceLandingSlug, ServiceLandingContent>;
