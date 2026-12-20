# Abid Hussain - Personal Portfolio

Frontend-focused full-stack developer helping startup founders build web applications, booking platforms and API integrations.

Built with Next.js App Router, React, TypeScript, Tailwind CSS and Framer Motion. This repository contains the portfolio source. Local edits remain local; pushing main triggers the connected Vercel deployment.

## Local development

    npm install
    npm run dev

Open the local URL printed by Next.js. Validate changes with:

    npm run typecheck
    npm run build

## Content

| File | Purpose |
| --- | --- |
| data/profile.ts | Positioning, contact links, availability and background |
| data/resume.ts | Verified work history, education and certifications |
| data/services.ts | Services and collaboration process |
| data/skills.ts | Technical toolkit without invented proficiency scores |
| data/projects.ts | Project drafts and explicitly published entries |
| data/testimonials.ts | Feedback drafts and explicitly published entries |
| data/blog.ts | Article drafts; publication requires complete content |
| public/resume.pdf | Public-safe resume download |

Only add published: true to a project or testimonial after verifying its accuracy and obtaining any required permission. Blog entries also require full content. Supplied template examples remain unpublished. Add project details, source links and images only when permitted by the client or employer.

The public pages and resume omit restricted employer project names, supplier identities and internal screenshots/code. Regenerate the downloadable PDF after updating resume data with:

    node scripts/generate-resume.mjs

The generator uses a local Chrome/Chromium installation. Set CHROME_PATH if it is not found automatically.

## Configuration

The canonical site URL defaults to https://www.aabidev.site. If you set `NEXT_PUBLIC_SITE_URL` in Vercel, use the final production URL without a trailing slash.

The contact form uses the existing server-side Gmail SMTP integration. Configure EMAIL_USER and EMAIL_PASS in local or deployment environment variables for delivery. Never commit credentials. Direct email, LinkedIn and GitHub links are also available on the Contact page.

## Design and release

The interface uses off-white, midnight navy, ice blue and royal blue with a symbol-based header and a concise founder-facing introduction. Geist fonts are self-hosted with their original licenses, so builds do not fetch Google Fonts. The standard development and production scripts use Next.js with its native compiler; no Webpack override is required.

The production site is https://www.aabidev.site/. Pushes to main use the existing Git-to-Vercel deployment integration.

### IndexNow

After Vercel reports a successful production deployment, GitHub Actions compares the public sitemap and rendered pages with the previous successful run's `indexnow-state` artifact. The first run or a missing snapshot establishes a baseline without submitting every page. Later runs submit added, changed and removed URLs. The workflow uses the existing public verification file at `/bingindexnowkey.txt` and requires no additional Vercel secrets.

Check **Actions → IndexNow** for results. Use **Run workflow** on `main` to check production manually if the deployment event was missed. A successful submission confirms receipt only. Check indexing separately in Bing Webmaster Tools.

- `node scripts/indexnow.mjs --check` validates the live site without submitting URLs or saving state.
- `node scripts/indexnow.mjs --submit /services` submits that specific live sitemap page. Use only for a real change missed by automation.
- `node --test scripts/indexnow.test.mjs` runs offline tests.
