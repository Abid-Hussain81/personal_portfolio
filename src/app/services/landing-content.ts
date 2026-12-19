import type { ServiceLandingSlug } from "@/data/service-landings";

export type ServiceLandingContent = {
  description: string;
  intro: string;
  sections: ReadonlyArray<{ heading: string; body: string }>;
  auditDescription: string;
  relatedLinks: ReadonlyArray<{ href: string; label: string }>;
};

export const serviceLandingContent = {
  "hotel-website-design": {
    description:
      "Custom website design for boutique hotels and luxury resorts, with mobile-first room pages, direct booking, and support for multiple languages and currencies.",
    intro:
      "I build websites for boutique hotels and luxury resorts that help guests compare rooms, picture their stay, and check availability from their phone.",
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
        heading: "Multilingual pages and rate display",
        body: "I can set up language-specific pages and navigation for the translations you supply. When your booking system supports multiple currencies, I can display available rates and show which currency guests will pay in before checkout.",
      },
    ],
    auditDescription:
      "Share your hotel or agency website. I’ll look at how guests explore rooms on mobile and where they can start a reservation.",
    relatedLinks: [
      { href: "/blog/hotel-direct-booking-mobile-checklist", label: "Check why hotel website visits aren’t turning into bookings" },
      { href: "/services/booking-engine-integration", label: "Integrate a hotel booking engine" },
      { href: "/services/hotel-website-speed-optimization", label: "Improve website speed" },
      { href: "/projects", label: "View hotel and travel-tech projects" },
    ],
  },
  "booking-engine-integration": {
    description:
      "Develop a direct hotel booking flow, connect compatible PMS and channel manager APIs, and get TravelgateX integration support.",
    intro:
      "I connect hotel websites to reservation systems and build direct booking flows that keep dates, rates, and guest choices clear from room selection through confirmation.",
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
        heading: "Reduce checkout friction",
        body: "Keep the selected dates and room in view, show taxes and fees before payment, and help guests recover if a rate expires or a room becomes unavailable. Tracking drop-off by step helps you see where guests leave and whether changes improve booking completion.",
      },
    ],
    auditDescription:
      "Share your website and I’ll review the path from room selection to checkout, including what happens when a reservation moves to an external provider.",
    relatedLinks: [
      { href: "/blog/hotel-direct-booking-mobile-checklist", label: "Test your mobile booking flow in five steps" },
      { href: "/services/api-integration", label: "Explore API integration for booking workflows" },
      { href: "/services/api-integration#payment-gateway-integration", label: "Connect a payment gateway to your checkout" },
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
    auditDescription:
      "Share your website and I’ll look for the images, scripts, or booking widgets with the biggest impact on the mobile experience.",
    relatedLinks: [
      { href: "/services/hotel-website-design", label: "Explore custom hotel website design" },
      { href: "/services/booking-engine-integration", label: "Improve your direct booking flow" },
      { href: "/projects", label: "View hotel and travel-tech projects" },
    ],
  },
} satisfies Record<ServiceLandingSlug, ServiceLandingContent>;
