# Site integration and owner context

Sharp Boys Playbook lives at `https://sharpboys-playbook.pages.dev` (Next.js App Router + OpenNext on Cloudflare Pages + Sanity CMS). Never guess file paths or schema fields—follow this verified contract.

## 1. Where Content Lives

- **Primary production CMS:** Sanity project `5vp3u0e9`, dataset `production`, mounted live at `/studio` (`https://sharpboys-playbook.pages.dev/studio`).
- **Live webhook:** Any create/update/delete on `insight`, `topic`, `siteSettings`, or `editorialPrint` in `production` fires Sanity webhook `4Edz7WXyGaf9pNLd` -> `POST https://sharpboys-playbook.pages.dev/api/revalidate`, updating `/`, `/insights`, `/insights/[slug]`, `/insights/[slug].md`, `/topics`, `/topics/[slug]`, `/search`, `/api/search`, `/sitemap.xml`, `/feed.xml`, `/llms.txt`, and `/llms-full.txt`.
- **Static fallback seed data:** `src/lib/insights.ts` and `src/lib/topics.ts` act only as fallbacks when Sanity isn't configured; **new and updated posts belong in Sanity**.

## 2. Exact Sanity `insight` Schema (`src/sanity/schemaTypes/insight.ts`)

| Field | Type | Requirement & Constraints |
|---|---|---|
| `title` | `string` | Required, `8–120` chars |
| `slug` | `slug` | Required, lowercase kebab-case, max `96` chars (`/insights/<slug>`) |
| `takeaway` | `text` | Required, `20–320` chars. Direct AEO summary under H1, in `/llms.txt`, `/feed.xml`, `/search`, OG cards |
| `topic` | `reference` -> `topic` | Required. Must reference one of the 6 topics below |
| `publishedAt` | `date` (`YYYY-MM-DD`) | Required |
| `lastChecked` | `date` (`YYYY-MM-DD`) | Required. Powers "Checked <date>", `<time datetime>`, `sitemap.ts`, and `dateModified` JSON-LD |
| `readingTime` | `number` | Required integer `1–45` (minutes) |
| `coverPrint` | `reference` -> `editorialPrint` | Optional override from Sanity CDN prints; falls back to topic's print |
| `coverImage` | `image` (+ required `alt`) | Optional custom Sanity upload with hotspot + LQIP |
| `textureOverride` | `string` | Optional fallback slug from `content/texture-manifest.json` |
| `body` | Portable Text `array` | `block` (`normal`, `h2`, `h3`, `blockquote`, `link`), `image` (`alt` required, `caption`), `callout` (`label`, `content`/`text`), `codeBlock` (`language`, `code`), `dataTable` (`caption`, `headers`, `rows[].cells`) |
| `sources` | `array` of `sourceItem` | `{ title, url, type: "official" \| "reference" \| "tool" \| "article", date }` |
| `faq` | `array` of `faqItem` | `{ question, answer }` (rendered visibly + `FAQPage` JSON-LD + indexed in `/search`) |
| `related` | `array` of `reference` -> `insight` | Explicitly curated sibling guides (`1–3`) |
| `tags` | `array` of `string` | Reuse existing tags where they fit |
| `status` | `string` | Required: `"published"` \| `"draft"` \| `"archived"` (default `"published"`) |
| `featured` | `boolean` | Homepage featured toggle (`false` default) |
| `isPlaceholder` | `boolean` | **Must be `false`** for real published entries (`true` shows `"Seed guide"` badge) |
| `seoTitle` | `string` | Optional `<title>` override (keep ≤ 60 chars) |
| `seoDescription` | `text` | Optional meta description override (keep ≤ 155 chars) |
| `tweetUrl` | `url` | Optional link to companion X/Twitter post |

## 3. Live Topics & Prints (`src/lib/topics.ts` & Sanity `production`)

Reuse these exact 6 topic slugs (do not create new topics unless the owner asks):

| Order | Slug | Title | Focus | Default Print Slug |
|---|---|---|---|---|
| 1 | `ai-videos` | AI videos | Making, editing and posting video with AI tools on Kenyan internet | `nairobi-after-dark` |
| 2 | `remote-work` | Remote work | Finding, applying for and doing work for people abroad from Kenya | `ngong-wind` |
| 3 | `automation` | Automation | Small systems and free tools that do the repeating parts for you | `nairobi-architecture` |
| 4 | `payments` | Payments | How money reaches Kenya, and what it costs on the way | `tana-delta-channels` |
| 5 | `freelancing` | Freelancing | Finding clients, positioning your work, and getting paid | `lamu-sails` |
| 6 | `scam-watch` | Scam watch | What to check before you trust an offer or share an ID | `mombasa-waterline` |

Available `editorialPrint` slugs in Sanity CDN (`12` curated prints): `nairobi-after-dark`, `ngong-wind`, `nairobi-architecture`, `tana-delta-channels`, `lamu-sails`, `mombasa-waterline`, `kitengela-glass`, `tsavo-red-earth`, `rift-valley-haze`, `diani-noon`, `kenya-sunlight`, `rift-horizon`.

## 4. Existing Tag Vocabulary (Reuse First)

- **Geography / Core:** `kenya`, `remote work`, `payments`, `freelancing`, `automation`, `scam watch`, `verification`
- **Payments & Work:** `mpesa`, `wise`, `payoneer`, `upwork`, `toptal`, `outlier`, `dataannotation`, `clients`, `portfolio`, `github`
- **AI & Tools:** `ai video`, `ai tools`, `ai training`, `cpu`, `capcut`, `runway`, `luma`, `ollama`, `free`, `gmail`, `n8n`, `make`, `productivity`

*(Never tag real articles with `"sample"`; reserve `"sample"` only if marked `isPlaceholder: true`.)*

## 5. Owner Notes (Playbook Context)

- **Audience:** Kenyans in Nairobi and across Kenya working online, building AI workflows on modest hardware, freelancing for foreign clients, routing international payouts (`M-Pesa`, `Wise`, `Payoneer`, local banks), automating repetitive work, and filtering real opportunities from scams.
- **Editorial positioning:** Grounded, dated, tested field library—not motivational Twitter hustle threads, not fake-rich screenshots, not speculative investment/forex/crypto advice.
- **Monetization neutrality:** Never describe resources or future offerings as "always free forever" (the owner keeps monetization flexibility open). Stick to factual pricing/tier status as of `lastChecked`.
- **Attribution boundaries:** Do not insert personal names (`Gichuki`, `baragu`) into site articles or metadata. Leave `@MohaBiG` Textures of Kenya footer/image credit untouched.
- **Preferred post lengths:** Reflection `150–500` words; Comedy escapade `600–1,200` words; Playbook / lesson post `700–1,400` words; Story post `900–1,800` words; Investigation `1,000–2,500` words.
- **Live publishing check:** After publishing to Sanity (`status: "published"`, `isPlaceholder: false`), verify `/insights/<slug>`, `/insights/<slug>.md`, `/sitemap.xml`, and `/api/search?q=<keyword>` return `200 OK` on `https://sharpboys-playbook.pages.dev`.
