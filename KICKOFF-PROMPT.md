# Paste this into Claude Code (run `claude` in the project folder, start in Plan Mode)

You are building the **Sharp Boys Playbook** website from scratch. Read these files first, completely: `CLAUDE.md` (product, rules, SEO/AEO/GEO requirements), `DESIGN.md` (Japanese-minimal design system and page blueprints), `content/texture-manifest.json` (the 12 "Textures of Kenya" images and what each is for), and the two skills in `.claude/skills/` (`seo-aeo-geo`, `mobile-ux-review`).

## How to work
1. **Plan first.** Output a short plan (phases below, files you will create, anything ambiguous). Make reasonable decisions yourself and list them as "Assumptions"; ask me only if truly blocked (domain name, Sanity project ID, Upstash credentials).
2. **Use skills.** Before each phase, invoke every applicable skill. Always use `seo-aeo-geo` when touching metadata, structured data, routes, robots, sitemap, feeds or content structure, and `mobile-ux-review` before finishing any page or component. If a `frontend-design` skill (or any other design/SEO/accessibility skill or plugin) is installed, use it too, and apply DESIGN.md over its defaults. If a skill is missing, follow the checklist in the matching `.claude/skills/*/SKILL.md` yourself.
3. **Verify against current docs.** Check the official docs for the installed versions of Next.js, Sanity/next-sanity, Tailwind and Upstash before using their APIs (use the Context7 MCP if available, otherwise fetch the docs). Do not rely on memory for caching, revalidation, metadata or Studio APIs.
4. **Mobile first.** Design and test at 360px width first, then 390, 768, 1280. Throttle to slow 4G when checking performance.
5. **Commit per phase** with conventional commits. After each phase run `pnpm typecheck && pnpm lint && pnpm build` and fix what fails before moving on.

## Phases
**0. Setup.** Scaffold Next.js + TypeScript + Tailwind + pnpm. Add fonts (Source Serif 4, Figtree) via `next/font`. Implement tokens from DESIGN.md as CSS variables and a Tailwind theme. Create the layout shell: header (seal + wordmark + text "Menu"), full-screen menu sheet, footer with texture credit. Skip link, focus styles, `lang="en-KE"`.
**1. Textures.** Place originals in `assets/textures-original/` (use the previews for now), write `scripts/optimize-textures.mjs` output into `public/textures/` (AVIF + WebP at 360/540/720/1080/1440/1920 wide), and build a `<TexturePrint>` component: `<figure>` with next/image, blur placeholder from `averageColor`, `object-position` from the manifest, label as `<figcaption>` below the image.
**2. Sanity.** Embedded Studio at `/studio`, the schemas in CLAUDE.md, a "Needs recheck" structure list, GROQ queries with typegen, a seed script (3 placeholder insights, 6 topics, siteSettings with the homepage entry copy from DESIGN.md). Placeholder insights must say plainly that they are placeholders and contain no real-world claims.
**3. Pages.** Home, Insights index (with lightweight client search over a pre-built JSON index), Topic, Insight, Topics, Start here, About, Method, 404, exactly per DESIGN.md blueprints. Portable Text renderer with accessible images, callouts and tables. Reading time, breadcrumb, Related.
**4. "This helped".** `/api/helpful` with validation, hashing, rate limit and Upstash INCR; the ensō control with optimistic UI, localStorage, `aria-pressed`, no-JS fallback. Share button: Web Share API, WhatsApp link, Copy link. Tests for the route.
**5. SEO / AEO / GEO layer.** Everything in CLAUDE.md: metadata, dynamic OG images, JSON-LD builders, robots, sitemap, RSS, llms.txt, llms-full.txt, `.md` mirror of each insight, canonical and breadcrumbs. Validate JSON-LD and run the `seo-aeo-geo` checklist; fix every failure.
**6. Revalidation + deploy readiness.** `/api/revalidate` webhook with tags, `README.md` (env vars, Sanity project and CORS origins, webhook setup, Upstash, Vercel, domain, Search Console, Bing Webmaster), `.env.example`.
**7. Polish and audit.** Run `mobile-ux-review`: Lighthouse mobile on 4 page types (target ≥ 95 everywhere), axe, keyboard-only pass, reduced-motion pass, 360px overflow check, JS-disabled read test. Fix, then report results in a table.

## Output I expect at the end
A running site, a short summary of decisions and assumptions, the Lighthouse/axe results table, a list of anything you could not do and why, and a list of what I must do manually (replace placeholder textures with full-resolution originals and confirm their licence, add real insights, connect domain, submit sitemap).

## Non-negotiables
No comments, reviews, ratings, scorecards, accounts, cookies, popups or third-party scripts. No text over textures. No invented facts. Sharp corners, hairlines, lots of space. If a choice is between "more" and "less", choose less.
