"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Seal from "@/components/ui/Seal";
import {
  searchInsightsAndTopics,
  tokenizeSearchQuery,
  type ExplorerInsightItem,
  type ExplorerTopicItem,
  type SearchMatchResult,
} from "@/lib/search";

export type { ExplorerInsightItem, ExplorerTopicItem };

const QUICK_SEARCH_TERMS = [
  "M-Pesa",
  "Wise",
  "Remote jobs",
  "AI tools",
  "Automation",
  "Scam watch",
];

interface InsightsExplorerProps {
  items: ExplorerInsightItem[];
  topics: ExplorerTopicItem[];
  basePath?: "/insights" | "/search";
  showTopicMatches?: boolean;
  placeholder?: string;
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function HighlightedText({
  text,
  terms,
}: {
  text: string;
  terms: string[];
}) {
  if (!terms.length || !text) return <>{text}</>;
  const pattern = terms
    .filter((t) => t.length >= 2)
    .sort((a, b) => b.length - a.length)
    .map(escapeRegExp)
    .join("|");

  if (!pattern) return <>{text}</>;

  const regex = new RegExp(`(${pattern})`, "gi");
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, index) => {
        const isMatch = index % 2 === 1;
        return isMatch ? (
          <mark
            key={`${index}-${part}`}
            className="bg-ochre/25 text-ink px-0.5 rounded-[2px]"
          >
            {part}
          </mark>
        ) : (
          <Fragment key={`${index}-${part}`}>{part}</Fragment>
        );
      })}
    </>
  );
}

export function InsightsIndexList({
  items,
  results,
  terms = [],
}: {
  items?: ExplorerInsightItem[];
  results?: SearchMatchResult[];
  terms?: string[];
}) {
  const rows: SearchMatchResult[] =
    results ??
    (items ?? []).map((item) => ({
      item,
      score: 0,
      snippet: item.takeaway,
      matchedInBody: false,
    }));

  if (rows.length === 0) {
    return (
      <div className="py-10 border-t border-ink space-y-3">
        <p className="font-serif text-lead text-muted m-0">
          No published entries match that search yet.
        </p>
        <p className="text-small text-muted m-0">
          Try a broader keyword such as M-Pesa, Wise, Outlier, KRA, or switch topic filters.
        </p>
      </div>
    );
  }

  return (
    <div className="border-t border-line">
      {rows.map(({ item, snippet, matchedInBody }) => (
        <Link
          key={item.slug}
          href={`/insights/${item.slug}`}
          className="row-link"
        >
          <span className="flex-[0_0_120px] text-small leading-[1.8] text-muted">
            <time dateTime={item.lastChecked} className="block">
              {item.lastCheckedLabel}
            </time>
            <span className="block text-[12px] text-muted/85">
              {item.readingTime} min read
            </span>
          </span>
          <span className="flex-[1_1_280px] min-w-0">
            <span className="font-serif rt flex items-baseline justify-between gap-4 text-[clamp(1.375rem,2.3cqi,1.75rem)] leading-[1.3] text-balance text-ink">
              <span>
                <HighlightedText text={item.title} terms={terms} />
              </span>
              <span
                aria-hidden="true"
                className="nav-arrow text-[18px] shrink-0 font-sans"
              >
                &rarr;
              </span>
            </span>
            <span className="block mt-2 text-[16px] leading-[1.55] text-muted">
              {matchedInBody && (
                <span className="inline-block mr-2 font-sans text-[11px] font-medium uppercase tracking-[0.06em] text-tea">
                  In note:
                </span>
              )}
              <HighlightedText text={snippet} terms={terms} />
            </span>
            <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mt-3 text-[13px] text-muted">
              <span className="inline-flex items-center gap-2 text-ink/85">
                <Seal size="xs" decorative />
                <span>{item.topicTitle}</span>
              </span>
              {item.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="border border-line bg-paper-deep/60 px-2 py-0.5 text-[11px] text-muted"
                >
                  {tag}
                </span>
              ))}
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}

export default function InsightsExplorer({
  items,
  topics,
  basePath = "/insights",
  showTopicMatches = false,
  placeholder = "Search entries, payment rails, tools, or topics",
}: InsightsExplorerProps) {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") || "";
  const urlTopic = searchParams.get("topic") || "";
  const inputRef = useRef<HTMLInputElement>(null);

  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);
  const [prevUrlTopic, setPrevUrlTopic] = useState(urlTopic);
  const [query, setQuery] = useState(urlQuery);
  const [selectedTopic, setSelectedTopic] = useState(urlTopic);

  if (urlQuery !== prevUrlQuery) {
    setPrevUrlQuery(urlQuery);
    setQuery(urlQuery);
  }
  if (urlTopic !== prevUrlTopic) {
    setPrevUrlTopic(urlTopic);
    setSelectedTopic(urlTopic);
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const syncUrl = (nextQuery: string, nextTopic: string) => {
    const params = new URLSearchParams();
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    if (nextTopic) params.set("topic", nextTopic);
    const qs = params.toString();
    const nextUrl = qs ? `${basePath}?${qs}` : basePath;
    window.history.replaceState(null, "", nextUrl);
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    syncUrl(value, selectedTopic);
  };

  const handleTopicChange = (topicSlug: string) => {
    const nextTopic = selectedTopic === topicSlug ? "" : topicSlug;
    setSelectedTopic(nextTopic);
    syncUrl(query, nextTopic);
  };

  const resetAll = () => {
    setQuery("");
    setSelectedTopic("");
    syncUrl("", "");
    inputRef.current?.focus();
  };

  const { results, matchingTopics, terms } = useMemo(
    () => searchInsightsAndTopics(items, topics, query, selectedTopic),
    [items, topics, query, selectedTopic]
  );

  const termsForHighlight = useMemo(() => tokenizeSearchQuery(query), [query]);

  return (
    <div>
      {/* Bottom-bordered search field */}
      <search className="mb-6">
        <form
          action={basePath}
          method="GET"
          onSubmit={(e) => {
            e.preventDefault();
            syncUrl(query, selectedTopic);
          }}
          className="flex items-center gap-3 border-b border-ink py-2 min-h-[44px]"
        >
          <label htmlFor="insights-search" className="visually-hidden">
            Search the playbook
          </label>
          <input
            ref={inputRef}
            id="insights-search"
            name="q"
            type="search"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder={placeholder}
            autoComplete="off"
            className="flex-1 min-w-0 border-0 bg-transparent font-sans text-[17px] text-ink placeholder:text-muted py-1 focus:outline-none"
          />
          {selectedTopic && (
            <input type="hidden" name="topic" value={selectedTopic} />
          )}
          {query ? (
            <button
              type="button"
              onClick={() => handleQueryChange("")}
              className="btn-chip"
            >
              Clear
            </button>
          ) : (
            <kbd
              aria-hidden="true"
              className="text-[12px] text-muted border border-line px-1.5 py-0.5 font-sans leading-none"
            >
              /
            </kbd>
          )}
        </form>
      </search>

      {/* Quick suggestions when query is empty on /search */}
      {showTopicMatches && !query.trim() && (
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-muted mr-1">
            Popular:
          </span>
          {QUICK_SEARCH_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => handleQueryChange(term)}
              className="btn-chip"
            >
              {term}
            </button>
          ))}
        </div>
      )}

      {/* Topic filter buttons */}
      <div
        className="flex flex-wrap items-center gap-2 mb-10"
        role="group"
        aria-label="Filter by topic"
      >
        <button
          type="button"
          onClick={() => {
            setSelectedTopic("");
            syncUrl(query, "");
          }}
          aria-pressed={selectedTopic === ""}
          className="btn-chip"
        >
          All ({items.length})
        </button>
        {topics.map((topic) => {
          const active = selectedTopic === topic.slug;
          return (
            <button
              key={topic.slug}
              type="button"
              onClick={() => handleTopicChange(topic.slug)}
              aria-pressed={active}
              className="btn-chip"
            >
              {topic.title} ({topic.count})
            </button>
          );
        })}
      </div>

      {/* Matching topic shelves when searching */}
      {showTopicMatches && matchingTopics.length > 0 && (
        <div className="mb-10">
          <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-tea mb-3">
            Matching topics
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {matchingTopics.map((topic) => (
              <Link
                key={topic.slug}
                href={`/topics/${topic.slug}`}
                className="border border-line bg-paper-deep/55 p-4 hover:border-ink transition-colors flex items-start justify-between gap-3"
              >
                <span className="min-w-0">
                  <span className="font-serif text-[1.125rem] text-ink block">
                    <HighlightedText text={topic.title} terms={terms} />
                  </span>
                  <span className="text-[14px] text-muted block mt-1 line-clamp-2">
                    <HighlightedText text={topic.description} terms={terms} />
                  </span>
                </span>
                <span className="text-[12px] text-muted shrink-0 font-sans pt-0.5">
                  {topic.count} &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <p className="text-small text-muted m-0" aria-live="polite">
          Showing {results.length}{" "}
          {results.length === 1 ? "entry" : "entries"}
          {query.trim() ? ` for "${query.trim()}"` : ""}
        </p>
        {(query.trim() || selectedTopic) && (
          <button
            type="button"
            onClick={resetAll}
            className="text-small text-seal hover:underline underline-offset-4 cursor-pointer bg-transparent border-0 p-0"
          >
            Reset search
          </button>
        )}
      </div>

      <InsightsIndexList results={results} terms={termsForHighlight} />
    </div>
  );
}
