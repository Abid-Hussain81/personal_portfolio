import type { MetadataRoute } from "next";
import { siteName } from "@/lib/metadata";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: siteName,
    start_url: "/",
    icons: [
      { src: "/icons/aabidev-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/aabidev-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
