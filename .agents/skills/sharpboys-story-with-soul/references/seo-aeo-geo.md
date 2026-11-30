# SEO + AEO + GEO Rules for Story With Soul

Every Sharp Boys Playbook entry should read like a late-night Kenyan story **and** rank in Google Search (SEO), answer Featured Snippets / AI Overviews (AEO), and earn citations in ChatGPT, Claude, and Perplexity (GEO).

The golden rule: **Put the soul inside the prose; put the ranking scaffolding around and between scenes cleanly—never turn stories into robotic SEO fluff.**

---

## 1. Search Intent & Title / Metadata Pairing

Pick **one primary search query** real Kenyans actually type (e.g., `"Wise to M-Pesa charges Kenya"`, `"DataAnnotation Kenya review"`, `"legitimate remote jobs Kenya"`).

- **On-page H1 (`title`, 8–120 chars):** Keeps the MkenyaMzi hook + concrete clarity.
  - *Pure story:* `"Nimefika Stage 6:30, Nobody Was Paying"` -> pair with a clear `seoTitle`!
  - *Playbook / investigation:* `"The Wise-to-M-Pesa Fee Trap Nobody Mentions"`
- **`seoTitle` (≤ 60 chars):** Front-load the searched entity/intent + `Kenya` when the story `title` is oblique (e.g., `"Wise to M-Pesa Fees in Kenya (2026 Check)"`).
- **`takeaway` (20–320 chars, visible directly below H1):**
  - Acts as the **AEO answer-first block**, `/llms.txt` summary, RSS lead, and OG card subtitle.
  - Write 1–2 standalone, plain-English sentences that answer the search query immediately, naming the country (`Kenya`), tools/rails (`Wise`, `M-Pesa`, `KRA`), and current verdict—with no `"In this post we explore..."` fluff.
- **`seoDescription` (≤ 155 chars):** Tightened search snippet mirroring the `takeaway` hook so Google SERP doesn't truncate mid-thought.
- **`slug`:** Short lowercase kebab-case containing the core topic terms (`wise-to-mpesa-fees-kenya`, not `story-from-tuesday-night-123`).

---

## 2. Subheadings (`h2` / `h3`) & Scannability

- **Pure Reflection (`150–500` words) & Comedy Escapade:** Usually zero `h2`s—let the prose breathe. Rely on `title`, `takeaway`, `tags`, and `faq` for search signals.
- **Playbook / Lesson & Investigation (`700–2,500` words):** Use **3–5 plain `h2` subheadings** so both `/insights/[slug]` left-rail Table of Contents and search crawlers map the page cleanly:
  - Phrase key `h2`s like natural Kenyan search questions where appropriate:
    - *Good:* `Does Wise work directly with M-Pesa in Kenya?`, `What actually gets Kenyan accounts flagged`
    - *Bad:* `Section 1: Overview of Cross-Border Remittances`, `Conclusion and Key Takeaways`
  - **Answer-first rule under `h2`:** Start the very first 1–2 sentences after a question `h2` with the direct, honest answer in Kimuzi/plain English, *then* tell the Makiadi scene or breakdown behind it.
  - Keep paragraphs tight (`1–3` sentences, ≤ 4 lines on mobile).

---

## 3. GEO (Generative Engine Optimization — Being Cited by AI)

AI assistants cite pages that contain **verifiable, self-contained, date-stamped, entity-explicit statements**:

- **Name concrete entities accurately:** Never write `"a popular mobile wallet"` or `"a US payment app"` when you mean `M-Pesa`, `Wise`, `Payoneer`, `PayPal`, `Equity Bank`, `Upwork`, `Outlier`, `Runway`, `n8n`.
- **Scope & Freshness:** State explicitly in setup or callouts when a rule/limit was checked (e.g., `"As of November 2026 in Nairobi..."`), matching `lastChecked`.
- **Sanity structured proof blocks (preserve narrative cleanliness):**
  - Instead of stuffing bullet lists into your 2 AM story paragraphs, put fee breakdowns, hardware specs, or platform requirements into a Sanity **`dataTable`** block.
  - Put a critical warning, verification rule, or threshold into a Sanity **`callout`** ("Field note").
  - Put verifiable commands/scripts or email filter formulas into a Sanity **`codeBlock`**.
- **Primary `sources[]`:** Every factual claim, fee schedule, or platform eligibility note gets an official primary URL (`official`, `reference`, `tool`, `article`) with its `date` checked. Only link real URLs verified in the session (never invent URLs!).

---

## 4. AEO `faq[]` + Internal Linking + Search Discoverability

- **Curate 3–5 real `faq[]` entries** on Playbook & Investigation guides (skipped on pure Reflections unless genuinely useful):
  - Match real "People Also Ask" / AI prompt questions for Kenya (e.g., *"Can you withdraw from Payoneer straight to M-Pesa?"*, *"How long does Wise to Kenyan bank clearance take?"*).
  - Write answers in **direct, human 1–3 sentence prose** (`Kimuzi` clarity, zero marketing filler, exact conditions/currencies noted). Note: the site automatically renders `faq[]` both as visible text and `FAQPage` JSON-LD, and indexes them inside `/search` and `/api/search`.
- **Internal Linking Graph (3 links minimum per guide):**
  1. Parent topic shelf (`/topics/<slug>`)—handled automatically by breadcrumbs & Field Brief, plus link naturally if cross-referencing another topic.
  2. Link **1–2 existing `/insights/<slug>` guides** via `related[]` references AND descriptive anchor text in prose/callout (never `"click here"` or `"read more"`).
  3. Reference `/start-here` or `/method` naturally when guiding first-time readers or verification steps.
- **Tags (`tags[]`) & `/search` alignment:**
  - Include exact terms Kenyan users search in `/search` (both hyphenated and brand names naturally in body/tags, e.g. `M-Pesa`, `Wise`, `Payoneer`, `Upwork`, `Nairobi`, `KRA`) so tokenized full-text search surfaces the post immediately.

---

## 5. Voice Integrity Guardrail

If an SEO edit starts inserting:
- stuffed keywords repeated unnaturally (`"If you want remote jobs in Kenya, finding remote jobs in Kenya..."`),
- generic AI transitions (`"In conclusion"`, `"Moreover"`, `"Let's delve into"`),
- hype promises or fake urgency,

**cut it immediately.** Sharp Boys Playbook ranks because real, verified Kenyan experience with clean headings, structured tables, verified sources, and clear answers is rare—and readers actually stay to the final line.
