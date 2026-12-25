import type { Metadata } from "next";
import localFont from "next/font/local";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Header } from "@/components/layout/Header";
import { PublicOnly } from "@/components/layout/PublicOnly";
import { Footer } from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { CompanionLoader } from "@/components/companion/CompanionLoader";
import { profile } from "@/data/profile";
import { createMetadata, homepageTitle, siteDescription, siteName, siteTitleTemplate } from "@/lib/metadata";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/Geist.ttf",
  weight: "100 900",
  display: "swap",
  variable: "--font-geist-sans",
});

const geistMono = localFont({
  src: "./fonts/GeistMono.ttf",
  weight: "100 900",
  display: "swap",
  variable: "--font-geist-mono",
});

const homepageMetadata = createMetadata();

export const metadata: Metadata = {
  ...homepageMetadata,
  metadataBase: new URL(profile.siteUrl),
  applicationName: siteName,
  title: { default: homepageTitle, template: siteTitleTemplate },
  openGraph: { ...homepageMetadata.openGraph, siteName },
  verification: {
    google: "0lV3EMyO4KKoy_dX236RThK2NnByF8mxdgZGKNkO1Bo",
  },
};

const homeUrl = new URL("/", profile.siteUrl).href;
const personId = `${homeUrl}#abid-hussain`;
const businessId = `${homeUrl}#aabidev`;
const address = { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" };
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${homeUrl}#website`,
      url: homeUrl,
      name: siteName,
      alternateName: ["AabiDev Studio", profile.name],
      description: siteDescription,
      publisher: { "@id": businessId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: profile.name,
      jobTitle: profile.role,
      url: new URL("/about", homeUrl).href,
      image: new URL("/Profile.jpg", homeUrl).href,
      address,
      sameAs: [profile.linkedin, profile.github],
    },
    {
      "@type": "Organization",
      "@id": businessId,
      name: siteName,
      url: homeUrl,
      description: "SaaS MVP development, online payment integration and booking platforms, including travel supplier APIs and AI chatbots.",
      founder: { "@id": personId },
      address,
      areaServed: "Worldwide",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const companionFlag = process.env.PORTFOLIO_COMPANION;
  const showCompanion = companionFlag === "1" || (companionFlag !== "0" && process.env.NODE_ENV === "development");
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen antialiased`}
      >
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <ThemeProvider>
          <PublicOnly><Header /></PublicOnly>
          <main className="min-h-screen">{children}</main>
          <PublicOnly>
            <Footer />
            {showCompanion && <CompanionLoader whatsapp={profile.whatsappUrl} />}
          </PublicOnly>
        </ThemeProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
