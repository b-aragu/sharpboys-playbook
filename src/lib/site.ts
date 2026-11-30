import { SiteConfig } from "./types";

const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://sharpboysplaybook.com"
).replace(/\/$/, "");

export const siteConfig: SiteConfig = {
  name: "Sharp Boys Playbook",
  tagline: "A written record of what actually works: tried, dated, and built to act on.",
  description:
    "A written record of what actually works in AI, remote work, and automation for Kenyans. Tried, dated, and verified on the ground.",
  url: baseUrl,
  author: {
    name: "Sharp Boys Playbook",
    shortName: "Sharp Boys",
    location: "Nairobi, Kenya",
    bio: "Independent Nairobi field publication testing AI tools, remote work platforms, automation workflows, and cross-border payouts from Kenya.",
    sameAs: [
      "https://x.com/sharpboysplaybook",
      "https://github.com/sharpboysplaybook",
      "https://linkedin.com/company/sharpboysplaybook",
    ],
  },
  twitterHandle: "@sharpboysplaybook",
};

export function getSiteUrl(path = ""): string {
  if (!path) return siteConfig.url;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export function formatDisplayDate(dateString: string): string {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function isStaleCheck(dateString: string, maxAgeDays = 90): boolean {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return false;
  const ageMs = Date.now() - date.getTime();
  return ageMs > maxAgeDays * 24 * 60 * 60 * 1000;
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function generateOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      url: getSiteUrl("/android-chrome-512x512.png"),
      width: 512,
      height: 512,
    },
    description: siteConfig.description,
    areaServed: {
      "@type": "Country",
      name: "Kenya",
    },
    sameAs: siteConfig.author.sameAs,
  };
}

export function generateWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "en-KE",
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function generatePersonJsonLd() {
  return generateOrganizationJsonLd();
}

export function generateDefinedTermJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    termCode: "sharp-boys",
    name: "sharp boys",
    description:
      "1) People who move smart: they spot the opening before the crowd does, and test it before they tell anyone. 2) Kenyans who test what works in AI, remote work, and automation on the ground, then write it down clearly.",
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

export function generateBreadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function generateWebPageJsonLd(page: {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": page.type || "WebPage",
    "@id": `${page.url}#webpage`,
    url: page.url,
    name: page.name,
    description: page.description,
    inLanguage: "en-KE",
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    about: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function generateCollectionPageJsonLd(collection: {
  name: string;
  description: string;
  url: string;
  items: { name: string; url: string; description?: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${collection.url}#collection`,
    url: collection.url,
    name: collection.name,
    description: collection.description,
    inLanguage: "en-KE",
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: collection.items.length,
      itemListElement: collection.items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: item.url,
        name: item.name,
        ...(item.description ? { description: item.description } : {}),
      })),
    },
  };
}

export function generateArticleJsonLd(article: {
  title: string;
  description: string;
  url: string;
  image: string;
  publishedAt: string;
  lastChecked: string;
  section?: string;
  tags?: string[];
  readingMinutes?: number;
}) {
  const minutes = article.readingMinutes && article.readingMinutes > 0
    ? article.readingMinutes
    : 5;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${article.url}#article`,
    headline: article.title,
    description: article.description,
    url: article.url,
    image: [article.image],
    datePublished: article.publishedAt,
    dateModified: article.lastChecked,
    inLanguage: "en-KE",
    ...(article.section ? { articleSection: article.section } : {}),
    ...(article.tags && article.tags.length > 0
      ? { keywords: article.tags.join(", ") }
      : {}),
    timeRequired: `PT${minutes}M`,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".takeaway-box", "article h2", ".faq-question", ".faq-answer"],
    },
    author: {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: getSiteUrl("/about"),
    },
    publisher: {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: getSiteUrl("/android-chrome-512x512.png"),
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": article.url,
    },
  };
}

export function generateFaqJsonLd(
  faq: { question: string; answer: string }[],
  pageUrl?: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(pageUrl
      ? {
          "@id": `${pageUrl}#faq`,
          url: `${pageUrl}#faq-heading`,
          isPartOf: { "@id": `${pageUrl}#article` },
        }
      : {}),
    inLanguage: "en-KE",
    mainEntity: faq.map((item, idx) => ({
      "@type": "Question",
      ...(pageUrl ? { "@id": `${pageUrl}#faq-${idx + 1}` } : {}),
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
