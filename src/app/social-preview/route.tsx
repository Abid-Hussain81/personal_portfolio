import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          padding: 80,
          background: "linear-gradient(125deg, #f9f9f6 48%, #e9f2ff)",
          color: "#162742",
        }}
      >
        <div style={{ display: "flex", fontSize: 72, fontWeight: 700, letterSpacing: -3 }}>
          {profile.name}
        </div>
        <div style={{ display: "flex", marginTop: 16, fontSize: 36, color: "#133969" }}>
          {profile.role}
        </div>
        <div style={{ display: "flex", marginTop: 42, fontSize: 26, color: "#43546c" }}>
          {profile.tagline}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
