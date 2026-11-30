import { extractInsightHeadings, insightToMarkdownBody } from "@/lib/data";
import { formatDisplayDate } from "@/lib/site";
import type { Insight, Topic } from "@/lib/types";

export interface ExplorerInsightItem {
  slug: string;
  title: string;
  takeaway: string;
  topicSlug: string;
  topicTitle: string;
  lastChecked: string;
  lastCheckedLabel: string;
  readingTime: string;
  tags: string[];
  headings: string[];
  searchBody: string;
  featured: boolean;
}

export interface ExplorerTopicItem {
  slug: string;
  title: string;
  description: string;
  count: number;
}

export interface SearchMatchResult {
  item: ExplorerInsightItem;
  score: number;
  snippet: string;
  matchedInBody: boolean;
}

function normalizeForSearch(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[-–—/]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function compactPlainText(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#>*_`|-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function insightToExplorerItem(insight: Insight): ExplorerInsightItem {
  const headings = extractInsightHeadings(insight).map((h) => h.text);
  const bodyPlain = compactPlainText(insightToMarkdownBody(insight));
  const faqPlain = (insight.faq ?? [])
    .map((f) => `${f.question} ${f.answer}`)
    .join(" ");
  const sourcesPlain = insight.sources.map((s) => s.title).join(" ");

  const searchBody = [bodyPlain, faqPlain, sourcesPlain]
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();

  return {
    slug: insight.slug,
    title: insight.title,
    takeaway: insight.takeaway,
    topicSlug: insight.topic.slug,
    topicTitle: insight.topic.title,
    lastChecked: insight.lastChecked,
    lastCheckedLabel: formatDisplayDate(insight.lastChecked),
    readingTime: insight.readingTime || "5",
    tags: insight.tags,
    headings,
    searchBody,
    featured: Boolean(insight.featured),
  };
}

export function topicsToExplorerItems(
  topics: Topic[],
  items: ExplorerInsightItem[]
): ExplorerTopicItem[] {
  return topics.map((topic) => ({
    slug: topic.slug,
    title: topic.title,
    description: topic.description,
    count: items.filter((item) => item.topicSlug === topic.slug).length,
  }));
}

function extractBodySnippet(searchBody: string, terms: string[]): string | null {
  if (!searchBody || terms.length === 0) return null;
  const lowerBody = searchBody.toLowerCase();

  let matchIndex = -1;
  for (const term of terms) {
    const idx = lowerBody.indexOf(term);
    if (idx !== -1 && (matchIndex === -1 || idx < matchIndex)) {
      matchIndex = idx;
    }
  }

  if (matchIndex === -1) return null;

  const start = Math.max(0, matchIndex - 55);
  const end = Math.min(searchBody.length, matchIndex + 145);
  let slice = searchBody.slice(start, end).trim();

  if (start > 0) {
    const firstSpace = slice.indexOf(" ");
    if (firstSpace > 0 && firstSpace < 20) slice = slice.slice(firstSpace + 1);
    slice = `...${slice}`;
  }
  if (end < searchBody.length) {
    const lastSpace = slice.lastIndexOf(" ");
    if (lastSpace > slice.length - 25 && lastSpace > 40) {
      slice = slice.slice(0, lastSpace);
    }
    slice = `${slice}...`;
  }

  return slice;
}

export function tokenizeSearchQuery(rawQuery: string): string[] {
  const normalized = normalizeForSearch(rawQuery);
  if (!normalized) return [];
  const compactWhole = rawQuery.trim().toLowerCase();
  const parts = normalized.split(" ").filter(Boolean);
  // Keep single-word punctuation-collapsed form too (e.g. "mpesa" matches "m-pesa")
  if (parts.length === 1 && compactWhole && !parts.includes(compactWhole)) {
    return parts;
  }
  return Array.from(new Set(parts));
}

function fieldMatchesTerm(fieldText: string, collapsedField: string, term: string): boolean {
  return (
    fieldText.includes(term) ||
    collapsedField.includes(term.replace(/\s+/g, ""))
  );
}

export function searchInsightsAndTopics(
  items: ExplorerInsightItem[],
  topics: ExplorerTopicItem[],
  rawQuery: string,
  selectedTopic = ""
): {
  results: SearchMatchResult[];
  matchingTopics: ExplorerTopicItem[];
  terms: string[];
} {
  const terms = tokenizeSearchQuery(rawQuery);
  const rawLower = rawQuery.trim().toLowerCase();

  const matchingTopics =
    terms.length === 0
      ? []
      : topics.filter((topic) => {
          const hay = normalizeForSearch(`${topic.title} ${topic.description}`);
          const collapsed = hay.replace(/\s+/g, "");
          return terms.every((term) => fieldMatchesTerm(hay, collapsed, term));
        });

  const scoped = selectedTopic
    ? items.filter((item) => item.topicSlug === selectedTopic)
    : items;

  if (terms.length === 0) {
    return {
      results: scoped.map((item) => ({
        item,
        score: 0,
        snippet: item.takeaway,
        matchedInBody: false,
      })),
      matchingTopics,
      terms,
    };
  }

  const scored: SearchMatchResult[] = [];

  for (const item of scoped) {
    const titleNorm = normalizeForSearch(item.title);
    const titleCollapsed = titleNorm.replace(/\s+/g, "");
    const tagsNorm = normalizeForSearch(item.tags.join(" "));
    const tagsCollapsed = tagsNorm.replace(/\s+/g, "");
    const headingsNorm = normalizeForSearch(item.headings.join(" "));
    const headingsCollapsed = headingsNorm.replace(/\s+/g, "");
    const topicNorm = normalizeForSearch(item.topicTitle);
    const topicCollapsed = topicNorm.replace(/\s+/g, "");
    const takeawayNorm = normalizeForSearch(item.takeaway);
    const takeawayCollapsed = takeawayNorm.replace(/\s+/g, "");
    const bodyNorm = normalizeForSearch(item.searchBody);
    const bodyCollapsed = bodyNorm.replace(/\s+/g, "");

    let allMatched = true;
    let score = item.featured ? 1 : 0;
    let matchedTopFields = false;
    let matchedBodyOnly = false;

    for (const term of terms) {
      let termScore = 0;
      if (fieldMatchesTerm(titleNorm, titleCollapsed, term)) {
        termScore += 12;
        matchedTopFields = true;
      }
      if (fieldMatchesTerm(tagsNorm, tagsCollapsed, term)) {
        termScore += 8;
        matchedTopFields = true;
      }
      if (fieldMatchesTerm(headingsNorm, headingsCollapsed, term)) {
        termScore += 6;
        matchedTopFields = true;
      }
      if (fieldMatchesTerm(topicNorm, topicCollapsed, term)) {
        termScore += 5;
        matchedTopFields = true;
      }
      if (fieldMatchesTerm(takeawayNorm, takeawayCollapsed, term)) {
        termScore += 5;
        matchedTopFields = true;
      }
      if (fieldMatchesTerm(bodyNorm, bodyCollapsed, term)) {
        termScore += 2;
        matchedBodyOnly = true;
      }

      if (termScore === 0) {
        allMatched = false;
        break;
      }
      score += termScore;
    }

    if (!allMatched) continue;

    if (rawLower && titleNorm.includes(normalizeForSearch(rawLower))) {
      score += 15;
    }

    const bodySnippet =
      !matchedTopFields && matchedBodyOnly
        ? extractBodySnippet(item.searchBody, terms)
        : extractBodySnippet(item.searchBody, terms);

    const takeawayMatches = terms.some((t) =>
      fieldMatchesTerm(takeawayNorm, takeawayCollapsed, t)
    );

    const snippet =
      !takeawayMatches && bodySnippet ? bodySnippet : item.takeaway;

    scored.push({
      item,
      score,
      snippet,
      matchedInBody: !takeawayMatches && Boolean(bodySnippet),
    });
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return (
      new Date(b.item.lastChecked).getTime() -
      new Date(a.item.lastChecked).getTime()
    );
  });

  return { results: scored, matchingTopics, terms };
}
