# CLAUDE.md: Sharp Boys Playbook

## What this is
A public, solo-curated library of insights for Kenyans on AI, remote work and automation (how to make AI videos, which remote-work sites have which requirements, how to automate email, how payouts reach Kenya). Think "a dictionary of what the sharp ones know": organised, dated, free. It is NOT a course, NOT a forum, NOT a review site. One author, Baragu (Gichuki Antony Baragu), Nairobi. Inspiration: TrustMRR (trust through specifics), Naval's Almanack (one person's knowledge, organised by topic), a dictionary (entries, definitions, no fluff).

## Audience and conditions
Kenyans, mostly on phones, often on slow or metered mobile data, many discovering via X (Twitter), WhatsApp shares, Google, and increasingly AI assistants (ChatGPT, Gemini, Claude, Perplexity). Design and performance decisions assume 360px wide screens and throttled 4G.

## Voice
Plain, confident, warm Kenyan English with an occasional light Sheng or Swahili phrase (never forced). Short sentences. Answer first, explain after. No hype, no "get rich quick", no income promises, no fake urgency. Dates and specifics over adjectives.

## Stack (decided)
Next.js (latest stable, App Router, TypeScript strict) · Tailwind CSS · Sanity (embedded Studio at /studio, `next-sanity`, GROQ with typegen) · Upstash Redis for the "This helped" counter · Vercel hosting. Package manager: pnpm. Before writing code for any of these, check the CURRENT official docs for the installed version (caching and revalidation APIs have changed between Next.js majors). Do not rely on memory.

## Hard product rules
- No user accounts, no comments, no reviews, no ratings, no scorecards.
- The only visitor interaction is **"This helped"** (one tap, no login) plus Share and search.
- No cookies, no cookie banner, no popups, no newsletter modal. Analytics must be cookieless (Vercel Analytics or Plausible/Umami).
- No third-party embeds or scripts (no Twitter/X widget JS). Link out to the original tweet instead.
- Never invent facts about platforms, payouts, requirements or earnings. Seed content must be clearly marked placeholder.
- Textures are third-party-credit pending: keep the `credit` field in content/texture-manifest.json and render a credit line in the footer. The owner must confirm licence before launch.

## Routes
`/` home · `/insights` index+search · `/insights/[slug]` · `/topics` · `/topics/[slug]` · `/start-here` · `/about` · `/method` · `/studio` · `/feed.xml` · `/sitemap.xml` · `/robots.txt` · `/llms.txt` · `/llms-full.txt` · `/api/helpful` · `/api/revalidate` · custom 404.

## Sanity content model
- `insight`: title (≤90), slug, topic (ref), takeaway (text, 1–2 sentences, ≤200 chars, required: it is the answer-first block and the meta description), body (Portable Text: h2/h3, paragraphs, lists, blockquote, image with alt+caption, callout, table), faq [{question, answer}] (optional), tweetUrl (url, must be x.com or twitter.com), sources [{label, url}], publishedAt, lastChecked (date, required), textureOverride (optional select from manifest), featured (bool), seoTitle/seoDescription (optional overrides).
- `topic`: title, slug, description (1–2 sentences), texture (select from manifest slug), order.
- `siteSettings` (singleton): site title, tagline, homepage dictionary-entry copy, author {name, short bio, links: X, GitHub, LinkedIn}, footer text.
Studio extras: a "Needs recheck" list = insights with lastChecked older than 90 days. Seed 3 clearly-placeholder insights and the 6 topics from DESIGN.md.

## Data flow
Static-first: pages are statically generated/ISR from Sanity with tag-based revalidation. `/api/revalidate` validates the Sanity webhook signature (next-sanity `parseBody`) and revalidates by tag. Visitors never hit the Sanity API. `/api/helpful` (POST {slug}): validate slug exists, hash(IP + UA + daily salt) to dedupe, rate-limit, INCR in Upstash, return count; store no raw IPs. Client keeps `helpful:<slug>` in localStorage to show the filled state and prevent repeats. The page renders without JS and the button degrades gracefully.

## SEO, AEO, GEO (required, not optional)
Use the `seo-aeo-geo` skill and its checklist on every page type. Summary:
- Metadata API: unique title (≤60) and description (= takeaway, ≤155), canonical, Open Graph + Twitter card, dynamic OG image per insight (`next/og`, texture + title on a paper label), `lang="en-KE"`, `metadataBase`.
- JSON-LD (escape `<`): `WebSite`, `Organization` (logo = seal PNG), `Person` (author, sameAs links), `Article` per insight (datePublished, dateModified = lastChecked, author, publisher, image, mainEntityOfPage), `BreadcrumbList`, `FAQPage` where real Q&A exist (for machine readability; do not expect Google rich results), `DefinedTerm` for "sharp boys" on /about.
- Answer-first writing: takeaway at top, question-style H2s where natural, short paragraphs, definitions, named entities (M-Pesa, Payoneer, Wise), numbers with date and source, "as of <date>, from Kenya" framing. Visible freshness: "Checked <date>".
- Machine access: `robots.ts` allows all crawlers incl. OAI-SearchBot, GPTBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended, CCBot (single config object so the owner can block training bots later); `sitemap.ts` with lastmod = lastChecked; `/feed.xml` (RSS/Atom, full text); `/llms.txt` (site summary + links to topics and top insights, markdown) and `/llms-full.txt`; every insight also available as clean markdown at `/insights/[slug].md`.
- Semantic HTML: `<main>`, `<article>`, `<time datetime>`, `<figure>/<figcaption>`, one H1, descriptive link text, no hidden/collapsed essential content.
- Performance is SEO: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 on mobile; Lighthouse mobile ≥ 95 (performance, accessibility, best practices, SEO); initial JS ≤ 90 KB gzip on text pages; server components by default, client components only for menu, search, helpful, share.
- Post-launch (document in README, do not automate): Search Console, Bing Webmaster Tools, submit sitemap, optional IndexNow ping from the revalidate webhook.

## Quality bar (definition of done)
`pnpm typecheck`, `pnpm lint`, `pnpm build` all pass · Lighthouse mobile ≥ 95 on /, /insights, an insight, a topic · axe has 0 serious issues · works with JS disabled for reading · tested at 360, 390, 768, 1280 widths and on throttled slow 4G · JSON-LD validates · all images have alt, width/height and correct `sizes` · README documents env vars, Sanity setup, webhook, deployment.

## Conventions
TypeScript strict, no `any`. Small server components. Tailwind with tokens from DESIGN.md (no arbitrary hex in components). `src/` layout: `app/`, `components/`, `lib/` (sanity, seo, jsonld, textures, helpful), `sanity/` (schema, queries). Conventional commits, one phase per commit. Write brief tests for slug validation, JSON-LD builders and the helpful route.

## Environment variables
NEXT_PUBLIC_SITE_URL · NEXT_PUBLIC_SANITY_PROJECT_ID · NEXT_PUBLIC_SANITY_DATASET · NEXT_PUBLIC_SANITY_API_VERSION · SANITY_API_READ_TOKEN · SANITY_REVALIDATE_SECRET · UPSTASH_REDIS_REST_URL · UPSTASH_REDIS_REST_TOKEN · HELPFUL_HASH_SALT
