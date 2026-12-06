import type { Metadata } from "next";
import { Container, PageHeader } from "@/components/layout/Container";
import { BlogListing } from "@/components/sections/BlogListing";
import { blogPosts } from "@/data/blog";
import { profile } from "@/data/profile";
import { createMetadata } from "@/lib/metadata";
import { formatDate } from "@/lib/utils";

const description = "Guides for independent hotels and agencies on direct booking websites, room availability, and making checkout easier for guests.";

export const metadata: Metadata = {
  ...createMetadata({ title: "Hotel Websites and Direct Booking Guides", description, path: "/blog" }),
  robots: { index: blogPosts.length > 0, follow: true },
};

export default function BlogPage() {
  const summaries = blogPosts.map(({ slug, title, excerpt, category, date, readTime, image }) => ({
    slug, title, excerpt, category, date, readTime, image, dateLabel: formatDate(date),
  }));

  return (
    <>
      <PageHeader title="Hotel websites and direct booking guides" description={description} />
      <Container className="section-pad">
        {summaries.length ? <BlogListing posts={summaries} /> : (
          <p className="text-body">Find my latest development notes on <a href={profile.linkedin} className="font-medium text-primary underline">LinkedIn</a>.</p>
        )}
      </Container>
    </>
  );
}
