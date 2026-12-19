import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/blog";
import { profile } from "@/data/profile";
import { Container } from "@/components/layout/Container";
import { createMetadata } from "@/lib/metadata";
import { formatDate } from "@/lib/utils";
import "./article.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

function getArticle(slug: string) {
  return blogPosts.find(post => post.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getArticle((await params).slug);
  const metadata = createMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
  });
  const authorUrl = new URL("/about", profile.siteUrl).href;
  const image = { url: new URL(post.image, profile.siteUrl).href, width: 1200, height: 630, alt: post.imageAlt ?? post.title };

  return {
    ...metadata,
    robots: { index: true, follow: true, "max-image-preview": "large" },
    authors: [{ name: post.author, url: authorUrl }],
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updatedAt,
      authors: [authorUrl],
      section: post.category,
      images: [image],
    },
    twitter: { ...metadata.twitter, card: "summary_large_image", images: [image] },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = getArticle((await params).slug);
  const home = new URL("/", profile.siteUrl).href;
  const blogUrl = new URL("/blog", home).href;
  const url = `${blogUrl}/${post.slug}`;
  const sections = (post.sections ?? []).map(section => ({
    ...section,
    id: section.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  }));
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        url,
        mainEntityOfPage: url,
        headline: post.title,
        description: post.excerpt,
        image: new URL(post.image, home).href,
        datePublished: post.date,
        dateModified: post.updatedAt,
        articleSection: post.category,
        inLanguage: "en",
        author: { "@type": "Person", "@id": `${home}#abid-hussain`, name: post.author, url: new URL("/about", home).href },
        publisher: { "@id": `${home}#aabidev` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: home },
          { "@type": "ListItem", position: 2, name: "Blog", item: blogUrl },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  return (
    <Container className="page-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <article className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:underline">Home</Link><span aria-hidden="true">/</span>
          <Link href="/blog" className="hover:underline">Blog</Link>
        </nav>
        <header>
          <h1 className="text-h1">{post.title}</h1>
          <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <Link href="/about" rel="author" className="font-semibold text-[var(--sage-ink)] underline underline-offset-4">{post.author}</Link>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{post.readTime}</span>
          </p>
        </header>
        <div className="article-copy mt-7">
          {post.content?.split(/\n\s*\n/).map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          <Image src={post.image} width={1200} height={630} sizes="(min-width: 820px) 48rem, 100vw"
            alt={post.imageAlt ?? post.title} loading="eager" className="my-6 w-full rounded-2xl border border-border" />
          {sections.length > 3 && (
            <details className="rounded-xl border border-border bg-card p-4">
              <summary className="cursor-pointer font-medium">In this article</summary>
              <nav aria-label="In this article">
                <ul>{sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.heading}</a></li>)}</ul>
              </nav>
            </details>
          )}
          {sections.map(section => (
            <section key={section.id} aria-labelledby={section.id}>
              <h2 id={section.id}>{section.heading}</h2>
              {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              {section.items && <ul>{section.items.map(item => <li key={item}>{item}</li>)}</ul>}
              {section.code && <pre role="region" tabIndex={0} aria-label={`Code example for ${section.heading}`}><code>{section.code}</code></pre>}
              {section.links && <ul>{section.links.map(link => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul>}
            </section>
          ))}
          {post.faqs?.length ? (
            <section aria-labelledby="article-faq-heading">
              <h2 id="article-faq-heading">Frequently asked questions</h2>
              <div className="mt-4 space-y-5">
                {post.faqs.map(({ question, answer }) => (
                  <div key={question}>
                    <h3 className="text-h3 text-foreground">{question}</h3>
                    <p className="mt-2">{answer}</p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}
        </div>
        <aside aria-labelledby="article-audit-heading" className="mt-10 rounded-2xl border border-[var(--sage-edge)] bg-[var(--sage-surface)] p-5 sm:p-7">
          <h2 id="article-audit-heading" className="text-xl font-semibold tracking-tight text-[var(--sage-ink)]">
            How easy is it to book on your hotel website?
          </h2>
          <p className="mt-2 text-body">
            Share your website and I’ll email you feedback on mobile usability, page speed, and the steps guests take to book.
          </p>
          <Link href="/contact#audit-form" className="action-primary mt-4">Get a free website audit</Link>
        </aside>
        <footer className="mt-10 border-t border-border pt-5">
          <Link href="/blog" className="font-semibold text-[var(--sage-ink)] underline underline-offset-4">All hotel booking articles</Link>
        </footer>
      </article>
    </Container>
  );
}
