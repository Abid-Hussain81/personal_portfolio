export const serviceLandings = [
  {
    slug: "hotel-website-design",
    title: "Custom Hotel Website Design",
    shortLabel: "Hotel Website Design",
  },
  {
    slug: "booking-engine-integration",
    title: "Hotel Booking Engine Integration",
    shortLabel: "Booking Engine Integration",
  },
  {
    slug: "hotel-website-speed-optimization",
    title: "Hotel Website Speed Optimization",
    shortLabel: "Hotel Website Speed Optimization",
  },
] as const;

export type ServiceLanding = (typeof serviceLandings)[number];
export type ServiceLandingSlug = ServiceLanding["slug"];
