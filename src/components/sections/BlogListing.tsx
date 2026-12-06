"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import type { BlogPost } from "@/data/blog";

type ArticleSummary = Pick<BlogPost, "slug" | "title" | "excerpt" | "category" | "date" | "readTime" | "image"> & {
  dateLabel: string;
};

export function BlogListing({ posts }: { posts: ArticleSummary[] }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const categories = ["All", ...new Set(posts.map(post => post.category))];
  const results = posts.filter(post =>
    (category === "All" || post.category === category) &&
    (post.title.toLowerCase().includes(search) || post.excerpt.toLowerCase().includes(search))
  );

  return (
    <>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <label className="relative w-full sm:max-w-xs">
          <span className="sr-only">Search articles</span>
          <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
          <input type="search" placeholder="Search articles" value={query} onChange={event => setQuery(event.target.value)}
            className="w-full rounded-lg border border-border bg-card py-2.5 pr-4 pl-10 text-base focus-visible:outline-primary" />
        </label>
        {categories.length > 2 && (
          <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
            {categories.map(topic => (
              <button key={topic} type="button" aria-pressed={category === topic} onClick={() => setCategory(topic)}
                className="rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground aria-pressed:border-[var(--sage-edge)] aria-pressed:bg-[var(--sage-surface)] aria-pressed:text-[var(--sage-ink)]">
                {topic}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {results.map(post => (
          <article key={post.slug} className="relative min-w-0 overflow-hidden rounded-2xl border border-border bg-card focus-within:border-primary hover:border-[var(--sage-action-edge)]">
            <Image src={post.image} width={1200} height={630} sizes="(min-width: 768px) 36rem, 100vw" alt=""
              className="aspect-[1200/630] w-full border-b border-border object-cover" />
            <div className="p-5 sm:p-7">
              <p className="text-eyebrow text-[var(--sage-ink)]">{post.category}</p>
              <h2 className="mt-3 text-2xl leading-tight font-medium tracking-tight">
                <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 hover:underline focus-visible:underline">{post.title}</Link>
              </h2>
              <p className="mt-3 text-body">{post.excerpt}</p>
              <p className="mt-5 flex flex-wrap gap-x-3 text-sm text-muted">
                <time dateTime={post.date}>{post.dateLabel}</time>
                <span>{post.readTime}</span>
              </p>
            </div>
          </article>
        ))}
      </div>
      {results.length === 0 && <p role="status" className="py-8 text-muted-foreground">No matching articles. Try another topic or search term.</p>}
    </>
  );
}
