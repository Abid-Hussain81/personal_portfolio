import type { Metadata } from "next";
import { Container, PageHeader } from "@/components/layout/Container";
import { BlogListing } from "@/components/sections/BlogListing";
import { blogPosts } from "@/data/blog";
import { profile } from "@/data/profile";
import { createMetadata } from "@/lib/metadata";
import { formatDate } from "@/lib/utils";

const description = "Practical guides by Abid Hussain on hotel booking websites, availability search, and the API checks behind a reliable checkout.";

export const metadata: Metadata = {
  ...createMetadata({ title: "Hotel Booking Development Blog", description, path: "/blog" }),
  robots: { index: blogPosts.length > 0, follow: true },
};

export default function BlogPage() {
  const summaries = blogPosts.map(({ slug, title, excerpt, category, date, readTime, image }) => ({
    slug, title, excerpt, category, date, readTime, image, dateLabel: formatDate(date),
  }));

  return (
    <>
      <PageHeader title="Hotel booking development blog" description={description} />
      <Container className="section-pad">
        {summaries.length ? <BlogListing posts={summaries} /> : (
          <p className="text-body">Find my latest development notes on <a href={profile.linkedin} className="font-medium text-primary underline">LinkedIn</a>.</p>
        )}
      </Container>
    </>
  );
}
