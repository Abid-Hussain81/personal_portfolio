import type { Metadata } from "next";
import { profile } from "@/data/profile";

export const siteDescription =
  "Abid Hussain builds hotel websites, direct booking flows and travel API integrations. Available worldwide for hotel projects and white-label agency partnerships.";

export const siteName = "AabiDev";
export const siteTitleTemplate = `%s | ${siteName}`;
export const homepageTitle = `${siteName} — Hotel Website, Direct Booking & Travel-Tech Developer`;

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
    ? siteTitleTemplate.replace("%s", () => title)
    : homepageTitle;
  const url = new URL(path, profile.siteUrl).href;
  const socialImage = image
    ? { url: new URL(image, profile.siteUrl).href, alt: pageTitle }
    : { url: new URL("/social-preview", profile.siteUrl).href, width: 1200, height: 630, alt: `${profile.name}, ${profile.specialization}` };

  return {
    ...(title ? { title } : {}),
    description,
    authors: [{ name: profile.name }],
    creator: profile.name,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      title: pageTitle,
      description,
      siteName,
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
