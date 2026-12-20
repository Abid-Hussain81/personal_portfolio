# Blog plan

## December 20, 2026 IndexNow setup

The live verification file matched the repository. IndexNow returned HTTP 202 for the homepage and HTTP 200 for the SaaS MVP and payment integration pages. Actual indexing remains unconfirmed. Two production scans of the 17 sitemap URLs found no changes between scans. The GitHub Actions workflow is locally tested. Verify its first production run in Actions before relying on automatic notifications for articles.

## December 20, 2026 Search Console check

The December 14 indexed examples included the blog listing, the React hotel search article and the hotel price recheck article. The last reported sitemap read was December 17 with 14 pages. The live sitemap now contains 17 URLs.

On December 20 Google confirmed priority crawl queue requests for the [mobile hotel checklist](https://www.aabidev.site/blog/hotel-direct-booking-mobile-checklist), [SaaS MVP development](https://www.aabidev.site/services/saas-mvp-development), [payment integration](https://www.aabidev.site/services/payment-gateway-integration), [booking integration](https://www.aabidev.site/services/booking-engine-integration) and [hotel speed optimization](https://www.aabidev.site/services/hotel-website-speed-optimization). All five were live and reported as unknown in URL Inspection before submission. Indexing remains unconfirmed. Recheck the Google Index view and sitemap read date on December 27. Avoid repeat requests for unchanged pages.

## December 19, 2026 publication log

Published [Hotel website traffic but no bookings? 5 mobile checks](https://www.aabidev.site/blog/hotel-direct-booking-mobile-checklist) in `41f843b`. This is the completed version of the mobile checklist draft. Maintain the published copy in `data/articles/hotel-direct-booking-mobile-checklist.ts`.

The intended reader is an independent hotel owner or agency seeing visits and Book Now clicks with few direct reservations. The target query is “hotel website traffic but no bookings”. [Lodging Engine](https://lodgingengine.com/academy/hotel-websites/hotel-website-traffic-but-no-bookings) and [Viktorum](https://www.viktorum.com/hotel-website-not-converting-bookings/) address this problem. [Cloudbeds](https://myfrontdesk.cloudbeds.com/hc/en-us/articles/52668171875739-Booking-Engine-Settings-FAQ) and [Google Analytics](https://support.google.com/analytics/answer/10071811?hl=en) informed the booking link and reporting checks. The worked example lets readers change one date in the portfolio demo and compare availability. Search volume is unverified.

Lint, TypeScript, production build and local Chrome checks passed. Tested the article from 320px to 1440px, the Direct bookings filter, the audit link and the sample inventory for 18 April 2027 with checkout on 21, 23 and 24 April. The demo returned two, one and zero rooms respectively.

Verified HTTP 200 on the canonical domain, rendered article and internal links, incoming links from the listing and both hotel design and booking integration pages, title, description, canonical, social tags, robots, BlogPosting, BreadcrumbList, 1200 × 630 cover and sitemap entry with lastmod among 15 URLs. Google indexing, rankings, traffic and inquiries remain unverified. Check the canonical URL and query impressions in Search Console when available.

## December 6, 2026 launch log

Abid authorized publishing the two completed evergreen guides as soon as the release checks pass. The authoring format is TypeScript under `data/articles/`. The landing page links to each article, with additional entry points from the main navigation and the relevant service pages. Public article images live under `public/blog/covers/`.

- `/blog/react-hotel-availability-search` covers loading, empty and failed searches, retrying the same stay and preventing stale room results in React.
- `/blog/hotel-booking-price-recheck` covers supplier quotes, rate changes and the choices a guest needs before committing to a reservation.

**Published and verified on December 6, 2026.** Vercel deployed `2524793` on the canonical host. Both guides and the listing returned HTTP 200 with indexable metadata. The public sitemap listed all three among 14 URLs. The public crawl also verified the article bodies without JavaScript, author/date markup, both images, links to the booking project and service pages, and exclusion of a sample draft. Desktop and mobile layouts, filters, and code overflow passed the local production browser checks.

Google indexing and organic traffic are unverified. In the verified domain property, inspect each article URL and check whether the existing sitemap is registered. Start collecting impressions, queries and clicks from December 6. See [launch research](LAUNCH-RESEARCH.md) for search evidence and the measurement plan. The November and December 4 observations below document the earlier draft-only site.

## Agreed direction

The homepage remains the professional portfolio. The blog lives at `/blog` on `https://www.aabidev.site`, with individual articles at `/blog/{slug}` and a Blog link planned for the existing navigation. Keep one Next.js app and the GitHub-to-Vercel deployment. A separate domain or paid CMS is unnecessary for the initial blog.

Write in Markdown while drafting. Repository-backed Markdown or MDX was discussed as a possible publishing format. The current site renders post content from TypeScript, so verify the simplest publishing workflow before changing the format. Add a database or CMS only if the workflow later needs one.

## Existing blog code

- `src/app/blog/page.tsx` and `src/components/sections/BlogListing.tsx` already provide a landing page and listing.
- `src/app/blog/[slug]/page.tsx` builds article pages from published records, creates article metadata, and splits article text into paragraphs. Full Markdown rendering would need implementation if requested.
- `data/blog.ts` has six sample draft records. The public `blogPosts` collection requires `published: true` and non-empty content. No sample met both conditions at handoff.
- The December 4, 2026 local production build emits `noindex, follow` for `/blog` while there are no published posts. The page switches to `index, follow` when the first post meets the publish criteria.
- `src/app/sitemap.ts` already adds published article URLs. Its static route list omits `/blog`. Confirm navigation and sitemap state before launch.

## Niche and editorial plan

**Direct booking websites for independent hotels and the agencies that serve them.** The main editorial goal is qualified inquiries for website design, booking integration, and mobile performance. Lead with the decision an owner or manager needs to make, use plain language, and give them a test or checklist they can use. Use technical guides selectively to show implementation experience to agency and travel-tech teams. Link each guide to the relevant service and give visitors a direct path to the free website audit.

December 6, 2026 audience update. The buyer-focused blog headline and both article audit links were verified on the live site. The mobile booking checklist is a draft. [Buyer keyword research](LAUNCH-RESEARCH.md#buyer-keyword-research-after-the-audience-update)

December 6, 2026 article update. Local changes use one title for each article’s heading and metadata, add short reader FAQs, and update article modification dates in the sitemap. After deployment, use URL Inspection to check whether Google has indexed each canonical and request a recrawl if needed. [URL Inspection guide](https://support.google.com/webmasters/answer/9012289)

### Weekly routine

With 8 to 15 hours available, use a 10-hour week as the baseline. Spend about six hours writing and checking one substantial guide, two hours on metadata, image optimization, internal links, and Search Console, and two hours sharing the work. Let the reader’s problem determine article length.

### First topics

1. Mobile direct booking checklist for hotel owners. [Unpublished draft](drafts/hotel-direct-booking-mobile-checklist.md)
2. What to ask a hotel booking engine provider before signing a contract.
3. How to compare the cost of direct bookings and OTA bookings using your own fees.
4. How to tell whether slow room pages or the booking engine are delaying mobile guests.

Secondary formats include fixes for exact errors, migrations with tested before-and-after examples, and tool comparisons for a specific use case. Use actual evidence for benchmarks and describe the setup. Validate wording and search demand with Keyword Planner where available, then use Search Console impressions and queries to guide follow-ups. Keyword Planner's competition metric measures advertisers.

### Distribution

Publish the full tutorial at `https://www.aabidev.site/blog/{slug}` first. Start with a LinkedIn clip or code snippet, plus a GitHub gist or demo repo when the article benefits from runnable code. Link each back to the full guide. Use an adapted excerpt on DEV or Hashnode when useful. If reposting in full, use the platform's canonical setting where supported and point to the original article on `www.aabidev.site`. Google can choose a different canonical. Share with relevant Reddit, Hacker News, or Lobsters communities when the post fits their rules and audience.

### Coordinating with LinkedIn

Include https://www.aabidev.site/ near the end of every LinkedIn post. For a post promoting a published tutorial, use its verified live URL on the same domain.

Keep Tuesday and Thursday for standalone posts at 8:00 PM PKT. When a tutorial is live, use that week's Wednesday post for its promotion at the time below. If the article is still a draft, write a standalone post with a different angle and save the article link for launch.

Give each promotion one concrete takeaway, such as a tested snippet, a before-and-after UI example, or an annotated demo. Link to the verified live article on `www.aabidev.site`. The first planned tutorial overlaps with the earlier LinkedIn post about loading, empty, and error states. Show a new implementation detail, such as how a retry works after a timeout, so the launch post adds something readers can use. Use synthetic examples or material cleared for public sharing.

### Publishing and promotion timing

Publish the article on the site whenever it is ready and verified. Google's published ranking guidance gives no preferred weekday or hour for tutorials. Its freshness systems apply to searches where recency matters. Crawl, index, and ranking timelines vary.

Use **Wednesday at 7:00 PM PKT** as the first LinkedIn promotion slot. Alternate with **Wednesday at 8:30 PM PKT** over the first 6 to 8 comparable posts as a trial. Keep post format roughly comparable, log the slot and format, and compare impressions, link clicks where available, and tagged referral visits if analytics is enabled. Treat a small sample as directional. Use community-specific rules and audience fit for X, Reddit, Hacker News, and DEV. The LinkedIn studies do not establish a shared best time across platforms or a reliable Sunday peak for this audience.

The proposed **5:00–9:00 PM PKT** window is **12:00–4:00 PM UTC**. It is **7:00–11:00 AM EST** or **8:00 AM–noon EDT** in New York, **4:00–8:00 AM PST** or **5:00–9:00 AM PDT** in Los Angeles, and **noon–4:00 PM GMT** or **1:00–5:00 PM BST** in London. The 7:00 PM PKT slot reaches New York at 9:00 AM EST or 10:00 AM EDT and London at 2:00 PM GMT or 3:00 PM BST. U.S. and UK clocks change on different dates. Use local time zones when scheduling for specific audiences.

- [Google Search ranking systems and freshness](https://developers.google.com/search/docs/appearance/ranking-systems-guide)
- [Buffer LinkedIn posting-time study](https://buffer.com/resources/best-time-to-post-on-linkedin/)
- [Sprout Social LinkedIn posting-time study](https://sproutsocial.com/insights/best-times-to-post-on-linkedin/)
- [NIST daylight saving rules](https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst) and [UK clock changes](https://www.gov.uk/when-do-the-clocks-change)

### First six weeks

- **Week 1.** Draft and publish the first tutorial. Reuse the existing domain, robots file, sitemap, and Search Console setup. Verify the blog navigation, canonical URL, and sitemap entries at launch.
- **Weeks 2–4.** Build the buyer-focused booking cluster. Link it to the relevant services and audit form. Use the React tutorial and rate-recheck guide as supporting material for readers who need implementation details.
- **Weeks 5–6.** Review indexing, impressions, and clicks. Fix broken links and follow the topics showing interest. Use six weeks as a review point. Indexing timelines vary, and Google publishes no 12–15 indexed article threshold for AdSense.

## First launch

- Gather the facts and examples for one original article and draft it under `blogs_setup/`.
- Use the existing site routes and pick the publishing format. Verify the article on desktop and mobile.
- When the article is ready to go live, add the Blog navigation link and the landing page to the sitemap. Verify metadata, the canonical URL, article links, and draft exclusion.
- Run the portfolio checks. After an authorized push, verify the live article and sitemap. Check discovery and index status in Search Console over time. Track article impressions, clicks, and queries there.

- Once the first article is live, verify that `https://www.aabidev.site/sitemap.xml` lists both `/blog` and the published article. In the `aabidev.site` Search Console property, confirm that exact sitemap URL is registered and submit it if missing. An existing sitemap can be updated in place. Use URL Inspection on the canonical article to check index status or request indexing. Google treats sitemap submission as a discovery hint and gives no immediate indexing guarantee. [Google sitemap guide](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

## Hosting and AdSense

Start by publishing and building steady readership. AdSense is a later option. If approved, the preferred placement is on articles, with the portfolio and contact pages kept ad-free. Google reviews site content and policy compliance and gives no fixed minimum post count or publishing cadence in its eligibility guidance.

Before monetizing, publish a footer-linked privacy policy that describes the site's actual data practices, including disclosures about Google ads and third-party cookies or similar identifiers. Keep the existing About and Contact pages easy to find. A separate Terms of Service page can be useful when the site needs one. Google's published AdSense eligibility checklist does not list it as a general requirement. [Google Publisher Policies on privacy disclosures](https://support.google.com/publisherpolicies/answer/10437794)

Vercel Hobby is available for personal, non-commercial use within its usage limits. Vercel classifies AdSense and advertising paid services as commercial use. If the Services page is actively used to sell freelance services, confirm plan eligibility with Vercel Support. Before serving ads, use a paid Vercel plan or hosting that permits commercial use. The domain can stay the same.

- [Vercel Fair Use Guidelines](https://vercel.com/docs/limits/fair-use-guidelines#commercial-usage)
- [AdSense eligibility](https://support.google.com/adsense/answer/9724)
- [Google guidance on helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Search Console performance guide](https://support.google.com/webmasters/answer/10268906)
- [Google guidance on crawl and indexing timelines](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
- [Google guidance on syndicated content](https://developers.google.com/search/docs/crawling-indexing/canonicalization-troubleshooting#syndicated-content)
