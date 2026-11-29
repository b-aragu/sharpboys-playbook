import type { PortableTextBlock } from "@portabletext/react";

export interface Topic {
  slug: string;
  title: string;
  description: string;
  textureSlug: string;
  order: number;
}

export interface Source {
  title: string;
  url: string;
  type: "official" | "reference" | "tool" | "article";
  date?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Insight {
  slug: string;
  title: string;
  takeaway: string;
  content: string;
  body?: PortableTextBlock[];
  topic: Topic;
  publishedAt: string;
  lastChecked: string;
  readingTime: string;
  textureOverride?: string;
  tweetUrl?: string;
  sources: Source[];
  faq?: FaqItem[];
  relatedSlugs: string[];
  tags: string[];
  status: "draft" | "published" | "archived";
  featured: boolean;
  isPlaceholder?: boolean;
  seoTitle?: string;
  seoDescription?: string;
}

export interface SiteSettingsData {
  siteName: string;
  tagline: string;
  kicker: string;
  heroTitle: string;
  heroDescription: string;
  searchPlaceholder: string;
  ctaPrimaryLabel: string;
  ctaPrimaryHref: string;
  ctaSecondaryLabel: string;
  ctaSecondaryHref: string;
  startHereIntro: string;
  startHereSlugs: string[];
  colophonNote: string;
  xUrl: string;
  githubUrl: string;
  contactEmail: string;
  seoDefaultTitle: string;
  seoDefaultDescription: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  author: {
    name: string;
    shortName: string;
    location: string;
    bio: string;
    sameAs: string[];
  };
  twitterHandle: string;
}
