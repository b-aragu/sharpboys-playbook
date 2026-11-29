import type { PortableTextBlock } from "@portabletext/react";

export interface EditorialPrint {
  slug: string;
  title: string;
  imageUrl?: string;
  lqip?: string;
  width?: number;
  height?: number;
  alt: string;
  objectPosition?: string;
  averageColor?: string;
}

export interface Topic {
  slug: string;
  title: string;
  description: string;
  textureSlug: string;
  order: number;
  print?: EditorialPrint;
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
  coverPrint?: EditorialPrint;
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
  termWord: string;
  termPronunciation: string;
  termDefinitionOne: string;
  termDefinitionTwo: string;
  termExampleQuote: string;
  playbookNounDescription: string;
  searchPlaceholder: string;
  ctaPrimaryLabel: string;
  ctaPrimaryHref: string;
  heroPrint?: EditorialPrint;
  methodHeading: string;
  methodSummary: string;
  methodPrint?: EditorialPrint;
  insightsIntro: string;
  insightsPrint?: EditorialPrint;
  topicsIntro: string;
  startHereLead: string;
  startHereIntro: string;
  startHereSlugs: string[];
  startHerePrint?: EditorialPrint;
  aboutLead: string;
  aboutPrint?: EditorialPrint;
  methodPagePrint?: EditorialPrint;
  notFoundPrint?: EditorialPrint;
  artworkCreditHandle: string;
  artworkCreditUrl: string;
  colophonNote: string;
  xUrl: string;
  githubUrl: string;
  linkedinUrl: string;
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
