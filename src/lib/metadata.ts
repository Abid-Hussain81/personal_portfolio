import type { Metadata } from "next";
import { profile } from "@/data/profile";

export const siteDescription =
  "Independent hotel website developer helping hotels and resorts build fast websites, improve direct booking flows and connect existing reservation systems.";

type PageMetadataOptions = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
};

export function createMetadata({
  title,
  description = siteDescription,
  path = "/",
  image,
}: PageMetadataOptions = {}): Metadata {
  const pageTitle = title
    ? `${title} | ${profile.name}`
    : `AabiDev | ${profile.specialization}`;
  const url = new URL(path, profile.siteUrl).href;
  const socialImage = image
    ? { url: image, alt: pageTitle }
    : { url: "/social-preview", width: 1200, height: 630, alt: `${profile.name}, ${profile.specialization}` };

  return {
    title: pageTitle,
    description,
    authors: [{ name: profile.name }],
    creator: profile.name,
    metadataBase: new URL(profile.siteUrl),
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      title: pageTitle,
      description,
      siteName: profile.name,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [socialImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
