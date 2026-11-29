import { Insight } from "./types";
import { topics } from "./topics";

const topicMap = new Map(topics.map((t) => [t.slug, t]));

function createInsight(
  data: Omit<Insight, "topic"> & { topicSlug: string }
): Insight {
  const topic = topicMap.get(data.topicSlug);
  if (!topic) throw new Error(`Topic not found: ${data.topicSlug}`);
  const { topicSlug: _ignored, ...rest } = data;
  void _ignored;
  return { ...rest, topic };
}

export const insights: Insight[] = [
  createInsight({
    slug: "how-to-find-legitimate-remote-jobs-kenya",
    title: "Remote work platforms that accept Kenyan applicants",
    takeaway:
      "Confirm Kenya eligibility and payout support before applying; Outlier, DataAnnotation, Wellfound, Upwork, and Toptal support Kenyan applicants with Wise or Payoneer.",
    content: `
      <h2>Which platforms accept applicants from Kenya?</h2>
      <p>Finding legitimate remote work as a Kenyan applicant comes with specific checks. Many job postings quietly exclude African countries, others are upfront-fee scams, and the legitimate ones often require a compatible payout rail before you start.</p>
      <p>As of January 2025, these platforms have verified paths for applicants based in Kenya:</p>

      <h3>AI training and data evaluation</h3>
      <ul>
        <li><strong>Outlier.ai</strong> — Hires Kenyan evaluators for coding, writing, and domain evaluation. Requires strong English and assessment pass. Pays via Payoneer or Wise.</li>
        <li><strong>DataAnnotation.tech</strong> — Accepts Kenyan applicants for coding evaluation tasks after a technical assessment.</li>
        <li><strong>Remotasks</strong> — Lower entry bar for annotation tasks; useful for getting familiar with task rubrics.</li>
      </ul>

      <h3>Remote job boards</h3>
      <ul>
        <li><strong>Wellfound</strong> — Startup roles; filter by "Worldwide" or timezone overlap with UTC+3.</li>
        <li><strong>We Work Remotely</strong> and <strong>Remote OK</strong> — Check each listing explicitly for country and tax-residency restrictions before tailoring a CV.</li>
      </ul>

      <h3>Freelance marketplaces</h3>
      <ul>
        <li><strong>Upwork</strong> — Broad marketplace; strong Kenyan-specific portfolio work helps stand out.</li>
        <li><strong>Toptal</strong> — Rigorous technical screening, accepts Kenyan developers.</li>
        <li><strong>CloudDevs</strong> — Focuses on Latin America and Africa for US clients.</li>
      </ul>

      <h2>Which payment methods reach Kenya reliably?</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Method</th>
            <th scope="col">Kenya support</th>
            <th scope="col">Typical fee</th>
            <th scope="col">Settlement</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Wise</td><td>Receive and withdraw</td><td>~0.5–1%</td><td>1–2 business days</td></tr>
          <tr><td>Payoneer</td><td>Receive and withdraw</td><td>~1–2%</td><td>2–5 business days</td></tr>
          <tr><td>PayPal</td><td>Receive + withdraw via M-Pesa/bank</td><td>~3–4%</td><td>Instant to 3 days</td></tr>
          <tr><td>Direct SWIFT wire</td><td>Most Kenyan banks</td><td>$15–30 flat</td><td>3–7 business days</td></tr>
          <tr><td>Deel / Remote.com</td><td>Via hiring employer</td><td>Often employer-covered</td><td>Varies</td></tr>
        </tbody>
      </table>

      <h2>How to strengthen a Kenyan remote application</h2>
      <ol>
        <li><strong>Own your timezone:</strong> State "Nairobi, EAT (UTC+3)" clearly—it overlaps fully with European mornings and US East Coast mornings.</li>
        <li><strong>Lead with live demos:</strong> Hosted work and clean GitHub READMEs carry more weight than certificates.</li>
        <li><strong>Verify the company first:</strong> Confirm the role appears on the company's own careers page before submitting personal documents.</li>
      </ol>
    `,
    topicSlug: "remote-work",
    publishedAt: "2025-01-15",
    lastChecked: "2025-01-20",
    readingTime: "8",
    takeawayOverride: undefined,
    sources: [
      { title: "Outlier.ai Careers", url: "https://outlier.ai/careers", type: "official", date: "2025-01-10" },
      { title: "DataAnnotation.tech FAQ", url: "https://dataannotation.tech/faq", type: "official", date: "2025-01-12" },
      { title: "Wise Kenya Help", url: "https://wise.com/help/articles/2973753", type: "official", date: "2025-01-05" },
      { title: "Payoneer Kenya Guide", url: "https://www.payoneer.com/kenya/", type: "official", date: "2025-01-08" },
    ],
    faq: [
      {
        question: "Do I need a US or EU bank account to work remotely from Kenya?",
        answer: "No. Most platforms and international clients pay into Wise, Payoneer, Deel, or directly via SWIFT into a Kenyan USD or KES bank account.",
      },
      {
        question: "What is the biggest sign a remote job posting is fake?",
        answer: "Any request to pay an application, training, or equipment fee—or an interview conducted solely via Telegram or WhatsApp text with no video call—is a red flag.",
      },
    ],
    relatedSlugs: [
      "remote-ai-training-jobs-kenya",
      "evaluate-online-opportunity-before-applying",
      "build-developer-portfolio-international-recruiters",
    ],
    tags: ["remote work", "kenya", "wise", "payoneer", "upwork", "toptal"],
    status: "published",
    featured: true,
    seoTitle: "Remote Work Platforms Accepting Kenyan Applicants",
    seoDescription:
      "Confirm Kenya eligibility and payout support before applying; Outlier, DataAnnotation, Wellfound, Upwork, and Toptal support Kenyan applicants.",
  } as Omit<Insight, "topic"> & { topicSlug: string; takeawayOverride?: undefined }),

  createInsight({
    slug: "ai-video-creation-limited-hardware",
    title: "Making AI videos without a dedicated GPU",
    takeaway:
      "You do not need an expensive GPU to make AI videos. Generate keyframes first, animate short 2–5 second clips on cloud free tiers, and stitch them in CapCut or DaVinci Resolve.",
    content: `
      <h2>Why image-to-video works better on normal laptops</h2>
      <p>Most AI video tutorials assume an RTX 4090 or paid cloud GPUs. On a standard 8–16 GB RAM laptop or a phone on Kenyan mobile data, pure text-to-video burns credits and bandwidth quickly. Starting with a still keyframe and animating short 2–5 second clips gives far more control per credit.</p>

      <h2>Free and browser-based video tools</h2>
      <ul>
        <li><strong>Runway</strong> — Browser-based generation with free starter credits; strong for short b-roll and concept clips.</li>
        <li><strong>Luma Dream Machine</strong> — Generates 5-second clips in the browser with a free monthly allowance.</li>
        <li><strong>Pika</strong> — Web and mobile image-to-video focused on controlled motion.</li>
        <li><strong>ComfyUI (CPU mode)</strong> — Free and local if you have 16 GB+ RAM and patience (5–15 minutes per short clip on CPU).</li>
      </ul>

      <pre><code># Local CPU fallback with ComfyUI
git clone https://github.com/comfyanonymous/ComfyUI
cd ComfyUI
pip install -r requirements.txt
python main.py --cpu</code></pre>

      <h2>What is the recommended low-data workflow?</h2>
      <ol>
        <li>Generate consistent keyframes first using a lightweight image generator.</li>
        <li>Animate only the shots that need motion (2–4 seconds at 720p uses a fraction of the data).</li>
        <li>Upscale final clips locally with <a href="https://github.com/upscayl/upscayl" target="_blank" rel="noopener">Upscayl</a> if needed.</li>
        <li>Assemble captions, voiceover, and cuts in CapCut, DaVinci Resolve, or Kdenlive.</li>
      </ol>

      <h2>Free editing tools compared</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Editor</th>
            <th scope="col">Platform</th>
            <th scope="col">Best for</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>CapCut</td><td>Android, iOS, Web, Desktop</td><td>Fast social cuts and auto-captions</td></tr>
          <tr><td>DaVinci Resolve</td><td>Windows, macOS, Linux</td><td>Long-form edits and colour grading</td></tr>
          <tr><td>Kdenlive</td><td>Linux, Windows, macOS</td><td>Open-source desktop editing</td></tr>
        </tbody>
      </table>
    `,
    topicSlug: "ai-videos",
    publishedAt: "2025-01-10",
    lastChecked: "2025-01-18",
    readingTime: "7",
    sources: [
      { title: "Runway Documentation", url: "https://runwayml.com/docs", type: "official", date: "2025-01-05" },
      { title: "Luma Dream Machine", url: "https://lumalabs.ai/dream-machine", type: "official", date: "2025-01-08" },
      { title: "ComfyUI Repository", url: "https://github.com/comfyanonymous/ComfyUI", type: "tool", date: "2025-01-10" },
      { title: "Upscayl Upscaler", url: "https://github.com/upscayl/upscayl", type: "tool", date: "2025-01-05" },
    ],
    faq: [
      {
        question: "Can I create AI videos from a smartphone in Kenya?",
        answer: "Yes. Browser-based generators like Runway and Luma run in the cloud, so your phone only uploads prompts/keyframes and downloads the finished 720p MP4.",
      },
    ],
    relatedSlugs: ["useful-free-ai-tools", "automate-repetitive-emails"],
    tags: ["ai video", "cpu", "capcut", "runway", "luma", "kenya"],
    status: "published",
    featured: true,
    seoTitle: "Making AI Videos Without a Dedicated GPU",
    seoDescription:
      "You do not need an expensive GPU to make AI videos. Use keyframes, cloud free tiers, and CapCut or DaVinci Resolve on standard laptops or phones.",
  }),

  createInsight({
    slug: "automate-repetitive-emails",
    title: "How to automate repetitive emails without writing code",
    takeaway:
      "Start with Gmail's free templates and filters before paying for tools; add n8n or Make only when an email needs to trigger actions in another app.",
    content: `
      <h2>Where should you start with email automation?</h2>
      <p>Most people jump straight into paid SaaS tools before exhausting what Gmail already gives them for free. If 80% of your repetitive messages are meeting links, status replies, or invoice routing, native filters and templates handle them with zero maintenance.</p>

      <h2>Level 1: Gmail templates and filters (free)</h2>
      <p>Turn on Templates under <strong>Settings &rarr; Advanced &rarr; Templates</strong>. Save your three most-repeated replies (intro, rate card, polite pass), then pair them with filters:</p>
      <ul>
        <li><strong>Newsletters:</strong> From sender &rarr; Apply label &rarr; Skip inbox.</li>
        <li><strong>Client attachments:</strong> Has attachment + client domain &rarr; Apply "Review" label.</li>
        <li><strong>Scheduling:</strong> Subject contains "call" or "meeting" &rarr; Auto-reply with your calendar link.</li>
      </ul>

      <h2>Level 2: Cross-app workflows with n8n or Make</h2>
      <p>Once an email needs to update a spreadsheet, save a PDF invoice to Google Drive, or notify WhatsApp, use a workflow runner:</p>
      <table>
        <thead>
          <tr>
            <th scope="col">Trigger</th>
            <th scope="col">Action</th>
            <th scope="col">Tool</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>New calendar booking</td><td>Send prep checklist email</td><td>Make / Zapier</td></tr>
          <tr><td>Client form submission</td><td>Create a draft reply in Gmail</td><td>Make / n8n</td></tr>
          <tr><td>Email labeled "invoice"</td><td>Save PDF to Drive and log row</td><td>n8n (self-hosted or cloud)</td></tr>
        </tbody>
      </table>

      <h2>Level 3: Apps Script + Gemini API</h2>
      <p>If you prefer everything inside Google Workspace with no third-party subscription, Apps Script can generate draft replies without auto-sending them—so a human still approves every message.</p>
      <pre><code>function autoDraftReplies() {
  const threads = GmailApp.search('is:unread newer_than:1d');
  threads.forEach((thread) => {
    const messages = thread.getMessages();
    const lastMsg = messages[messages.length - 1];
    const draft = callGemini(lastMsg.getPlainBody());
    thread.createDraftReply(draft);
  });
}</code></pre>
    `,
    topicSlug: "automation",
    publishedAt: "2025-01-05",
    lastChecked: "2025-01-12",
    readingTime: "6",
    sources: [
      { title: "Gmail Templates Support", url: "https://support.google.com/mail/answer/11399443", type: "official", date: "2025-01-01" },
      { title: "n8n Self-Hosting Docs", url: "https://docs.n8n.io/hosting/", type: "tool", date: "2025-01-05" },
    ],
    relatedSlugs: ["useful-free-ai-tools", "ai-video-creation-limited-hardware"],
    tags: ["automation", "gmail", "n8n", "make", "productivity"],
    status: "published",
    featured: true,
    seoTitle: "Automate Repetitive Emails Without Writing Code",
    seoDescription:
      "Start with Gmail's free templates and filters before paying for tools; add n8n or Make when emails need to trigger actions in other apps.",
  }),

  createInsight({
    slug: "build-developer-portfolio-international-recruiters",
    title: "Building a portfolio international clients understand",
    takeaway:
      "Deploy live demos for every project, own your Nairobi (UTC+3) location upfront, and write one honest case study instead of listing ten tutorial clones.",
    content: `
      <h2>Why live proof matters when working from Kenya</h2>
      <p>International clients and recruiters cannot meet you in person. Your portfolio answers three questions in ten seconds: what problem you solve, what you actually shipped, and whether you can communicate clearly across timezones.</p>

      <h2>What belongs on the first screen</h2>
      <ul>
        <li><strong>Clear positioning:</strong> Role, stack, and domain in two plain sentences.</li>
        <li><strong>Location and timezone:</strong> State "Nairobi, Kenya (EAT / UTC+3)" with confidence—it gives strong overlap with Europe and early US East Coast hours.</li>
        <li><strong>Direct contact:</strong> Email, GitHub, and LinkedIn without gated contact forms.</li>
      </ul>

      <h2>How to present 3–5 real projects</h2>
      <p>Replace generic tutorial clones with three to five complete projects. For each one, document:</p>
      <ol>
        <li>The concrete problem and who uses it.</li>
        <li>What you personally built and owned.</li>
        <li>A live URL on Vercel, Netlify, Railway, or Render—recruiters rarely clone repos locally.</li>
        <li>A clean GitHub README with setup notes and trade-offs.</li>
      </ol>

      <h2>Free hosting tiers for live demos</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Platform</th>
            <th scope="col">Best for</th>
            <th scope="col">Free tier note</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Vercel</td><td>Next.js, React, static sites</td><td>Hobby projects</td></tr>
          <tr><td>Netlify</td><td>Static sites and edge functions</td><td>100 GB bandwidth/month</td></tr>
          <tr><td>Railway</td><td>Full-stack apps + Postgres</td><td>Trial/starter credit</td></tr>
          <tr><td>Render</td><td>Web services and APIs</td><td>Spins down when idle</td></tr>
        </tbody>
      </table>
    `,
    topicSlug: "freelancing",
    publishedAt: "2025-01-08",
    lastChecked: "2025-01-15",
    readingTime: "6",
    sources: [
      { title: "Vercel Pricing", url: "https://vercel.com/pricing", type: "official", date: "2025-01-01" },
      { title: "Railway Pricing", url: "https://railway.com/pricing", type: "official", date: "2025-01-01" },
      { title: "Wellfound for Candidates", url: "https://wellfound.com/candidates", type: "official", date: "2025-01-05" },
    ],
    relatedSlugs: [
      "how-to-find-legitimate-remote-jobs-kenya",
      "evaluate-online-opportunity-before-applying",
    ],
    tags: ["freelancing", "portfolio", "kenya", "github", "clients"],
    status: "published",
    featured: true,
    seoTitle: "Building a Portfolio International Clients Understand",
    seoDescription:
      "Deploy live demos for every project, state your Nairobi (UTC+3) timezone upfront, and publish one deep case study over ten tutorial clones.",
  }),

  createInsight({
    slug: "evaluate-online-opportunity-before-applying",
    title: "Five checks before you trust an online job or offer",
    takeaway:
      "Never pay an upfront fee, never send an ID or bank details before a signed contract, and verify the domain and careers page independently in five minutes.",
    content: `
      <h2>The 5-minute verification check</h2>
      <p>Before spending an hour tailoring a CV or sharing personal documents, spend five minutes checking whether the company and posting exist outside a chat message.</p>

      <div class="callout-note">
        <p><strong>Stop immediately if you see any of these:</strong></p>
        <ul>
          <li>Asking for money—application fees, training kits, clearance certificates, or equipment deposits.</li>
          <li>Requesting national ID photos, passport scans, or banking/M-Pesa details before a formal offer letter.</li>
          <li>Interviews conducted only on Telegram, WhatsApp, or Discord text with no live video call.</li>
          <li>Unrealistic pay for entry-level data entry or "urgent hiring" pressure to decide today.</li>
        </ul>
      </div>

      <h2>Free verification tools you can run in Kenya</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">What to check</th>
            <th scope="col">Where to look</th>
            <th scope="col">Cost</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Domain age &amp; history</td><td>whois.domaintools.com, archive.org</td><td>Free</td></tr>
          <tr><td>Kenyan company registration</td><td>eCitizen / Business Registration Service (BRS)</td><td>Free / nominal</td></tr>
          <tr><td>Company careers page</td><td>Official domain careers URL (not just a board repost)</td><td>Free</td></tr>
          <tr><td>Team verification</td><td>LinkedIn company page employee list</td><td>Free</td></tr>
        </tbody>
      </table>

      <h2>How to protect your documents when applying</h2>
      <ul>
        <li>Use a dedicated email address for job applications.</li>
        <li>Send PDFs rather than editable Word files.</li>
        <li>Never share your national ID or KRA PIN until you have a verified contract and video onboarding.</li>
      </ul>
    `,
    topicSlug: "scam-watch",
    publishedAt: "2025-01-12",
    lastChecked: "2025-01-12",
    readingTime: "5",
    sources: [
      { title: "FTC Job Scams Guide", url: "https://consumer.ftc.gov/articles/job-scams", type: "official", date: "2024-12-01" },
      { title: "Kenya eCitizen / BRS", url: "https://ecitizen.go.ke/", type: "official", date: "2025-01-01" },
    ],
    faq: [
      {
        question: "Should a legitimate remote employer ask for a training or onboarding fee?",
        answer: "No. Legitimate employers and vetted platforms do not charge applicants to apply, train, or unlock payouts.",
      },
    ],
    relatedSlugs: [
      "how-to-find-legitimate-remote-jobs-kenya",
      "remote-ai-training-jobs-kenya",
    ],
    tags: ["scam watch", "verification", "kenya", "remote work"],
    status: "published",
    featured: true,
    seoTitle: "Five Checks Before You Trust an Online Job Offer",
    seoDescription:
      "Never pay an upfront fee or send ID photos before a signed contract. Run a five-minute domain, careers page, and company check first.",
  }),

  createInsight({
    slug: "remote-ai-training-jobs-kenya",
    title: "Remote AI training jobs: what Kenyan applicants should check",
    takeaway:
      "AI annotation and model-evaluation platforms like Outlier and DataAnnotation accept Kenyan applicants, but task supply fluctuates—set up Wise or Payoneer first and treat pay as variable.",
    content: `
      <h2>How AI training work actually behaves</h2>
      <p>AI model-evaluation work is one of the more accessible remote paths from Kenya, especially for writers, coders, and domain specialists. However, project queues go up and down without notice—treat it as supplementary contract income rather than a fixed monthly salary.</p>

      <h2>Platforms compared (as of January 2025)</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Platform</th>
            <th scope="col">Typical work</th>
            <th scope="col">Kenya eligible</th>
            <th scope="col">Payout rail</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Outlier.ai</td><td>Coding evaluation, writing, domain review</td><td>Yes</td><td>Payoneer, Wise</td></tr>
          <tr><td>DataAnnotation.tech</td><td>Code review and debugging evaluation</td><td>Yes</td><td>Payoneer, Wise</td></tr>
          <tr><td>Remotasks</td><td>Annotation and categorisation</td><td>Yes</td><td>Payoneer, Airtm</td></tr>
          <tr><td>Appen</td><td>Search evaluation, transcription</td><td>Project-dependent</td><td>Payoneer, Hyperwallet</td></tr>
        </tbody>
      </table>

      <h2>Before you sit an assessment</h2>
      <ul>
        <li><strong>Stable connection:</strong> Unpaid assessments often run 1–3 hours; avoid submitting over flaky tethering.</li>
        <li><strong>Follow the rubric strictly:</strong> Evaluators grade consistency against written guidelines, not personal preference.</li>
        <li><strong>Set up payouts early:</strong> Verify your Payoneer or Wise account and Kenyan ID before your first task week.</li>
        <li><strong>Keep records for KRA:</strong> Contract payouts are self-reported foreign income; save weekly statements.</li>
      </ul>
    `,
    topicSlug: "remote-work",
    publishedAt: "2025-01-18",
    lastChecked: "2025-01-22",
    readingTime: "6",
    sources: [
      { title: "Outlier.ai Careers", url: "https://outlier.ai/careers", type: "official", date: "2025-01-15" },
      { title: "DataAnnotation.tech", url: "https://dataannotation.tech", type: "official", date: "2025-01-15" },
      { title: "Kenya Revenue Authority", url: "https://www.kra.go.ke/", type: "official", date: "2025-01-01" },
    ],
    relatedSlugs: [
      "how-to-find-legitimate-remote-jobs-kenya",
      "evaluate-online-opportunity-before-applying",
    ],
    tags: ["ai training", "outlier", "dataannotation", "kenya", "remote work"],
    status: "published",
    featured: false,
    seoTitle: "Remote AI Training Jobs for Kenyans",
    seoDescription:
      "AI evaluation platforms like Outlier and DataAnnotation accept Kenyan applicants, but task supply fluctuates—set up Wise or Payoneer first.",
  }),

  createInsight({
    slug: "useful-free-ai-tools",
    title: "Free AI tools worth bookmarking without a card",
    takeaway:
      "You can cover writing, cited research, code completion, and local models using free tiers from Claude, Perplexity, Codeium, and Ollama without entering a card.",
    content: `
      <h2>Writing and research</h2>
      <ul>
        <li><strong>Perplexity</strong> — Cited web search; useful for finding primary documentation fast.</li>
        <li><strong>Claude</strong> — Strong for structured drafting, document analysis, and careful editing on the free tier.</li>
      </ul>

      <h2>Coding</h2>
      <ul>
        <li><strong>Codeium</strong> — Free autocomplete and chat across VS Code and JetBrains.</li>
        <li><strong>Continue.dev</strong> — Open-source IDE extension that pairs with local models via Ollama.</li>
      </ul>

      <h2>Audio, transcription, and local models</h2>
      <ul>
        <li><strong>Whisper (local via whisper.cpp or Ollama)</strong> — Free offline transcription with zero per-minute fees once downloaded.</li>
        <li><strong>Ollama</strong> — Run open-weight models locally if your laptop has 16 GB+ RAM.</li>
      </ul>
    `,
    topicSlug: "ai-videos",
    publishedAt: "2025-01-03",
    lastChecked: "2025-01-20",
    readingTime: "4",
    sources: [
      { title: "Claude", url: "https://claude.ai", type: "official", date: "2025-01-01" },
      { title: "Perplexity", url: "https://perplexity.ai", type: "official", date: "2025-01-01" },
      { title: "Ollama", url: "https://ollama.ai", type: "tool", date: "2025-01-01" },
    ],
    relatedSlugs: ["ai-video-creation-limited-hardware", "automate-repetitive-emails"],
    tags: ["ai tools", "free", "ollama", "kenya"],
    status: "published",
    featured: false,
    seoTitle: "Free AI Tools Worth Bookmarking Without a Card",
    seoDescription:
      "Cover writing, cited research, coding, and local models using free tiers from Claude, Perplexity, Codeium, and Ollama.",
  }),

  createInsight({
    slug: "how-money-reaches-kenya-sample-guide",
    title: "How money reaches Kenya from an overseas client (sample entry)",
    takeaway:
      "Placeholder entry for site review: test a small payout first, compare FX spread against flat wire fees, and always check current KES withdrawal rules before invoicing.",
    content: `
      <div class="callout-note">
        <p><strong>Placeholder entry:</strong> This sample entry exists to demonstrate the Payments topic and page layout during site review. Replace with a live-tested Kenyan withdrawal breakdown with exact dates and receipts before publishing.</p>
      </div>

      <h2>Why you test the payout rail before you invoice</h2>
      <p>The headline fee on a payment platform is rarely the whole cost. Between sender fees, USD-to-KES exchange spreads, and intermediary bank charges, two routes that both claim "low fees" can land very different amounts in M-Pesa or a local Kenyan bank account.</p>

      <h2>Common routes to compare when testing</h2>
      <ul>
        <li><strong>Wise:</strong> Transparent mid-market FX conversion; check supported KES bank or mobile-money corridors for your account region.</li>
        <li><strong>Payoneer:</strong> Widely supported by marketplaces like Upwork and Outlier; compare withdrawal minimums and FX spread to local bank vs M-Pesa.</li>
        <li><strong>Employer-of-Record (Deel / Remote):</strong> Common for full-time remote contracts; verify whether local KES or USD wire fees are covered.</li>
        <li><strong>Direct SWIFT wire:</strong> Best reserved for larger invoices where a flat $15–$30 intermediary fee is a small percentage of the total.</li>
      </ul>
    `,
    topicSlug: "payments",
    publishedAt: "2026-11-14",
    lastChecked: "2026-11-29",
    readingTime: "3",
    isPlaceholder: true,
    sources: [
      { title: "Wise Help Centre", url: "https://wise.com/help/articles/2973753", type: "official", date: "2026-11-14" },
      { title: "Payoneer Kenya Overview", url: "https://www.payoneer.com/kenya/", type: "official", date: "2026-11-14" },
    ],
    relatedSlugs: [
      "how-to-find-legitimate-remote-jobs-kenya",
      "build-developer-portfolio-international-recruiters",
    ],
    tags: ["payments", "mpesa", "wise", "payoneer", "kenya", "sample"],
    status: "published",
    featured: false,
    seoTitle: "How Money Reaches Kenya From Overseas Clients (Sample)",
    seoDescription:
      "Placeholder entry for review: test a small payout first, compare FX spread against flat wire fees, and verify KES withdrawal rules before invoicing.",
  }),
];

export function getInsight(slug: string): Insight | undefined {
  return insights.find((i) => i.slug === slug && i.status === "published");
}

export function getAllInsights(): Insight[] {
  return insights
    .filter((i) => i.status === "published")
    .sort(
      (a, b) =>
        new Date(b.lastChecked).getTime() - new Date(a.lastChecked).getTime()
    );
}

export function getLatestInsights(limit = 5): Insight[] {
  return getAllInsights().slice(0, limit);
}

export function getFeaturedInsights(): Insight[] {
  return getAllInsights().filter((i) => i.featured);
}

export function getInsightsByTopic(topicSlug: string): Insight[] {
  return getAllInsights().filter((i) => i.topic.slug === topicSlug);
}

export function getTopicStats(topicSlug: string): {
  count: number;
  lastChecked: string;
} {
  const matching = getInsightsByTopic(topicSlug);
  const latest = matching[0]?.lastChecked || "2025-01-20";
  return {
    count: matching.length,
    lastChecked: latest,
  };
}

export function getMostRecentCheckDate(): string {
  const all = getAllInsights();
  return all[0]?.lastChecked || "2025-01-22";
}

export function getRelatedInsights(currentSlug: string, limit = 2): Insight[] {
  const current = getInsight(currentSlug);
  if (!current) return [];

  const related = current.relatedSlugs
    .map((slug) => getInsight(slug))
    .filter((i): i is Insight => i !== undefined && i.slug !== currentSlug);

  if (related.length >= limit) return related.slice(0, limit);

  const fallback = getAllInsights().filter(
    (i) => i.slug !== currentSlug && !related.some((r) => r.slug === i.slug)
  );

  return [...related, ...fallback].slice(0, limit);
}

export function stripHtmlToMarkdown(html: string): string {
  return html
    .replace(/<pre><code>([\s\S]*?)<\/code><\/pre>/gi, "\n```\n$1\n```\n")
    .replace(/<h2[^>]*>(.*?)<\/h2>/gi, "\n## $1\n")
    .replace(/<h3[^>]*>(.*?)<\/h3>/gi, "\n### $1\n")
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, "- $1\n")
    .replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, "\n$1\n")
    .replace(/<a[^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/gi, "[$2]($1)")
    .replace(/<strong[^>]*>(.*?)<\/strong>/gi, "**$1**")
    .replace(/<em[^>]*>(.*?)<\/em>/gi, "*$1*")
    .replace(/<[^>]+>/g, "")
    .replace(/&rarr;/g, "→")
    .replace(/&amp;/g, "&")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&lsquo;|&rsquo;/g, "'")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
