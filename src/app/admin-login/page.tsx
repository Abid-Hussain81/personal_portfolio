import type { Metadata } from "next";
import Tracker from "./Tracker";
import "./tracker.css";

export const metadata: Metadata = {
  title: "Private workspace",
  robots: { index: false, follow: false, nocache: true },
  alternates: null,
  openGraph: null,
  twitter: null,
  description: null,
};

// Only the empty shell can be rendered publicly. All records come from the authenticated API.
export default function AdminPage() {
  return <Tracker />;
}
