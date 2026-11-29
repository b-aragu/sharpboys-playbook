# DESIGN.md: Sharp Boys Playbook design system
Japanese minimalism × "Textures of Kenya". Mobile-first (design at 360px, then scale up).

## Spirit, not costume
Borrow the principles of Japanese design, never its clichés: no kanji, no torii, no rising-sun disc, no brush-stroke fonts.
- **Ma (間)**: space is content. One idea per screen. Generous, deliberate emptiness.
- **Kanso (簡素)**: remove until it hurts, then stop. If a UI element has no job, delete it.
- **Wabi-sabi**: the textures carry the imperfection and warmth; the UI stays calm and exact.
- **Shibui**: quiet, understated. Restraint in colour: one accent, used rarely.
- **Fukinsei (asymmetry)**: balance, not symmetry. Off-centre images, ragged-right text, uneven columns.

## Tokens (CSS variables; Tailwind theme extends these)
Derived from the textures (washi paper from Sisal/Magadi/Kitengela backgrounds, ink from the wallpaper captions, seal red from Mombasa Waterline).
| Token | Value | Use |
|---|---|---|
| --paper | #F6EEE2 | page background |
| --paper-deep | #EDE2D0 | quiet sections, image placeholders |
| --ink | #17211B | text, links, buttons (a green-black, never pure #000) |
| --muted | #5E645B | dates, labels (5.3:1 on paper) |
| --line | #DCD0BC | 1px hairlines |
| --seal | #B3301F | the hanko seal, filled helpful state, rare emphasis (5.4:1 on paper) |
| --tea | #24480C | optional: focus ring on texture panels, very rare |
Light theme only for v1. Never use a gradient, shadow or blur on UI. Radius 0 everywhere (sharp, like the brand name).

## Type
- **Display / H1 / headword / takeaway / article body**: Source Serif 4 (next/font, variable, `opsz` on), weight 400, 500 for emphasis. Tracking -0.01em on display sizes.
- **UI / labels / captions / nav**: Figtree 500, sentence case, letter-spacing 0.01em. No ALL CAPS, no heavy weights (no Archivo Black here).
| Role | Mobile | ≥ 900px |
|---|---|---|
| Display (home headword) | 56/60 | 112/108 |
| H1 | 36/44 | 56/64 |
| Lead / takeaway | 22/34 | 26/40 |
| H2 | 26/34 | 32/42 |
| Body | 18/31 | 19/33 |
| Small / caption | 14/22 | 14/22 |
Reading column max 65ch. Ragged right, `text-wrap: pretty` on paragraphs, `text-wrap: balance` on headings.

## Space ("ma" scale)
8, 16, 24, 40, 64, 104, 168 only. Mobile page margin 24; section gap 64–104. Desktop section gap 104–168. When unsure, add space.

## Layout patterns
1. **Framed print + museum label**: a texture at aspect 4/5 (mobile) inside the margins, with a label BELOW it (never text over images): title in Figtree 500 14px ink, "Textures of Kenya" in muted. No border, no shadow.
2. **Asymmetric split (≥ 900px)**: texture strip in columns 1–5 (sticky, full height under the header), content in columns 7–12. Like a hanging scroll beside a page of text.
3. **Typographic index (no cards)**: each row = small date (muted) / title (serif 22) / one-line takeaway (muted, 16) / hairline below. Hover or focus: title gets an underline offset 4px. Used for latest insights and topic pages.
4. **Topic list**: rows with a 72×96 texture thumb on the left (like a book spine), topic name (serif 22), count and one-line description. No grid of boxes.
5. **The seal (hanko)**: 28–32px square, --seal fill, paper-coloured "s." in Source Serif 4, very slightly irregular edge via a tiny SVG turbulence filter (static, no animation). Used (a) beside the wordmark in the header, (b) as the "checked" stamp beside the Last checked date on every insight.
6. **Ensō helper control**: the Helpful button is text plus an open circle (○). On press the circle fills with --seal (●) and the count ticks up. Label: "This helped". No emoji, no thumbs.

## Texture rules
- Never a page background behind text. Never behind body copy. Never overlay a gradient to "fix" contrast.
- At most one texture above the fold, at most two in any viewport. Everything else lazy.
- Each texture has a fixed job (see content/texture-manifest.json `use`): home Kericho From Above; insights index Kitengela Glass; about Sisal; start-here Kisii Stonework; 404 Turkana Volcanic Stone; default OG image Lake Magadi; topics: AI videos Nairobi After Dark, Remote work Ngong Wind, Automation Nairobi Architecture, Payments Tana Delta Channels, Freelancing Lamu Sails, Scam watch Mombasa Waterline.
- An insight inherits its topic's texture for the OG image and an optional slim banner (aspect 21/9). `textureOverride` in Sanity can change it.
- Use `object-position` from the manifest for cropping on desktop. Serve AVIF then WebP via next/image, with sizes 360/540/720/1080/1440/1920, quality ~60, and a blur placeholder from `averageColor`.
- Budgets: hero ≤ 90 KB on mobile (AVIF), thumbs ≤ 8 KB, no more than 150 KB of images above the fold. Respect `Save-Data`: serve the smallest size.
- The supplied previews are 675×1200. For desktop strips and retina you need originals of at least 1200×2000. Do not upscale: replace the originals, then run `scripts/optimize-textures.mjs`.

## Page blueprints
**Home (mobile order)**: header (seal + "Sharp Boys Playbook" left, text "Menu" right, 56px) → Kericho print + label → dictionary entry (headword `sharp boys` display serif, pronunciation italic muted, two numbered senses, one italic Sheng/English example, then `playbook` as a smaller second entry) → text link "Open the playbook →" → "Latest" index (5 rows) → Topics list (6 rows) → footer. Copy lives in Sanity `siteSettings`, seeded with the text below.
Headword entry copy (seed): 1) "People who move smart: they spot the opening before the crowd does, and test it before they tell anyone." 2) "Kenyans who share what works in AI, remote work and automation, free, instead of selling it back as a course." Example: "Huyo ni sharp. He tested the payout first, then wrote it all down." playbook (noun): "A written record of what actually works: tried, dated, and kept here for anyone to read."
**Menu**: full-screen paper sheet, links set in serif 32, Insights / Topics / Start here / About / Method. Close with text "Close". Focus trapped, Esc closes.
**Insights index**: Kitengela print, search field (bottom border only), topic filter as plain text links, then the typographic index.
**Topic**: topic texture print, one-sentence description, index of its insights.
**Insight**: breadcrumb (small, muted) → H1 → meta line: seal + "Checked 29 Nov 2026" + reading time → TAKEAWAY as lead paragraph (this is the answer-first block, 1–2 sentences) → body (serif, 65ch; images full-bleed within margins with captions) → FAQ section if present (visible, not collapsed) → Sources list → "Originally shared on X ↗" → "This helped" ensō control + Share (Web Share API, WhatsApp link, Copy link) → two Related rows.
**About**: Sisal print, who/why in 120 words, the `DefinedTerm` entry for "sharp boys", links.
**Method**: how insights are checked, how often rechecked, what "Checked" means, corrections policy, disclaimer: results vary, not financial advice, never promises earnings.
**404**: Turkana print, "This page is not here." and a link home.

## Motion
Enter: opacity 0→1 and translateY 8→0 over 400ms ease-out, once. Images fade in from the placeholder colour. No parallax, no loops, no scroll-jacking, no hover zoom. Honour `prefers-reduced-motion` (no movement, instant). View Transitions between pages only as progressive enhancement.

## Accessibility
WCAG 2.2 AA. Touch targets ≥ 44px. Visible focus ring: 2px --ink, offset 3px (--tea on dark textures). Single H1 per page, logical headings. Skip link. `lang="en-KE"`. Every image has meaningful alt from the manifest (describe the picture, don't repeat the caption). Labels are real `<figcaption>`s.

## Do not
Card grids, drop shadows, rounded corners, gradients, emoji, popups, cookie banners (no cookies), carousels, infinite scroll, stock photos, parallax, text over textures, more than one accent colour, ALL CAPS, bold-everywhere.
