# Portfolio context

## Identity and purpose

- Abid Hussain, **Full-Stack Developer | AI & Automation Engineer**, based in Lahore, Pakistan.
- The portfolio presents Abid’s work in full-stack development, API integrations, AI search, and workflow automation. TravelTech remains his industry specialty. The published booking guides show that specialty in practice.
- GitHub profile is [Abid-Hussain81](https://github.com/Abid-Hussain81). Public links and profile copy are maintained in `data/profile.ts`.

## December 8, 2026 positioning update

The website and downloadable résumé use Abid’s approved title. The Projects page presents Folio’s PDF question answering, Zibra’s hybrid product search, and a locally tested borrowing automation prototype. Describe Zibra’s embedding-based search separately from its rule-based recommendations. Describe the borrowing workflow as a local prototype with a test notification receipt. The existing hotel service pages and published booking guides retain their focus. No new articles or routes were added as part of this update.

Before the production push, all 14 sitemap URLs passed local checks for distinct title and description tags, canonical URLs, Open Graph and Twitter metadata, and valid JSON-LD. Chrome checks covered the hero at widths from 320px to 1440px, the AI toolkit tab, mobile interior pages, and the updated résumé download. Google indexing of the refreshed copy is unverified.

The homepage demo section now leads with a simulated Folio document assistant and a sample webhook workflow. The reservation demo remains available at `/#booking-demo`, linked from Projects and the hotel availability article. The production build and local browser checks verified the new demos and booking confirmation.

## December 7, 2026 content positioning

The site-wide copy refresh passed a local production build. The homepage introduces the broader offer, Services explains what a client can hire Abid for, and About and Experience show how he contributes to a team. Dedicated hotel pages and the booking guides describe the TravelTech specialty. All 14 sitemap URLs passed checks for unique page metadata, a single H1, canonical URLs, structured data where applicable, and working internal links. Desktop and mobile navigation and the broadened audit form passed local browser checks with simulated delivery.

| Search intent | Where it belongs |
| --- | --- |
| Web development for businesses or agency support | Homepage, Services and About |
| WordPress maintenance or Elementor troubleshooting | Services, backed by the WordPress responsibilities in Experience |
| Multilingual website development and content management | Services, with language navigation and editing of client-supplied content |
| Website deployment support | Services, scoped to the GitHub and Vercel workflow used on this portfolio |
| Hotel website design, direct booking, and hotel website speed | The respective hotel service pages |
| REST, GraphQL, or travel API integration | API service and relevant projects |

Search results for WordPress maintenance emphasized updates and troubleshooting, while multilingual service results emphasized language navigation and editable language versions. Use those concrete tasks when they match the offer. This research establishes intent. Search volumes and the site's Search Console figures remain unverified. [WordPress service example](https://velasquezdeveloper.com/en/wordpress-repair/) · [Multilingual service example](https://intex-agency.com/services/multilingual-website-development/) · [Elementor update guidance](https://elementor.com/help/steps-to-take-before-updating-your-site/) · [Vercel Git deployment guide](https://vercel.com/docs/git) · [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

## Code and deployment

- Portfolio repo is `D:\portfolio\personal_portfolio`. GitHub remote is [Abid-Hussain81/personal_portfolio](https://github.com/Abid-Hussain81/personal_portfolio). The `main` branch deploys through Vercel.
- The app uses Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, and npm. Shared navigation is in `src/components/layout/Header.tsx`, with links defined in `data/profile.ts`.
- The canonical host is [www.aabidev.site](https://www.aabidev.site/). The bare domain permanently redirects to `www`. The previous Vercel URL was `https://abidhussainportfolio.vercel.app/`.
- Usual checks from the portfolio repo are `npm run lint`, `npm run typecheck`, and `npm run build`. Use `npm run dev` to check the site locally.
- During handoff preparation, `main` matched `origin/main` and pointed to `80f9577` (search metadata and browser branding). Recheck branch and working tree when resuming.

## Design decisions to carry forward

- Use the existing light, warm palette with sage accents, readable text, and compact vertical spacing. Use shared page layouts and card styles for continuity across the site.
- The homepage uses warm frosted-glass effects and scroll-driven motion, including a stacking-card pattern. On blog pages use motion where it helps, with reduced-motion support and readable mobile layouts.
- In the Expertise cards use plain Font Awesome icons inline with their headings. Avoid decorative numbering, eyebrow labels, separator strokes, and icon background tiles in comparable blog UI.
- Keep the role wording consistent with the rest of the site.

## SEO and Search Console

- On December 6, 2026 the blog launched on `www` with two hotel booking guides. The production sitemap contained 14 canonical URLs. The live blog routes, structured data and link checks are recorded in [the launch log](BLOG-PLAN.md#december-6-2026-launch-log).
- `src/lib/metadata.ts` contains shared metadata helpers. Check `src/app/layout.tsx`, `src/app/robots.ts`, and `src/app/sitemap.ts` when reviewing new public routes.
- Search Console uses the `aabidev.site` domain property. The live test for the exact `https://www.aabidev.site/` URL passed. Actual index status remained unconfirmed during the discussion. Check **Google Index** for the canonical URL. The older redirect or crawl errors shown for the bare host are historical observations.
- Keep public article canonicals and sitemap links on `www`. Include the blog landing page when it is publicly promoted and add only published articles. Check the production sitemap after deployment.
- [Google URL Inspection guide](https://support.google.com/webmasters/answer/9012289)
