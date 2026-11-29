"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Seal from "@/components/ui/Seal";

export interface ExplorerInsightItem {
  slug: string;
  title: string;
  takeaway: string;
  topicSlug: string;
  topicTitle: string;
  lastChecked: string;
  lastCheckedLabel: string;
  tags: string[];
}

export interface ExplorerTopicItem {
  slug: string;
  title: string;
}

interface InsightsExplorerProps {
  items: ExplorerInsightItem[];
  topics: ExplorerTopicItem[];
}

export function InsightsIndexList({ items }: { items: ExplorerInsightItem[] }) {
  if (items.length === 0) {
    return (
      <p className="py-10 font-serif text-lead text-muted border-t border-ink">
        No insights match that filter.
      </p>
    );
  }

  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <Link
          key={item.slug}
          href={`/insights/${item.slug}`}
          className="row-link"
        >
          <time
            dateTime={item.lastChecked}
            className="flex-[0_0_120px] text-small leading-[1.8] text-muted"
          >
            {item.lastCheckedLabel}
          </time>
          <span className="flex-[1_1_280px] min-w-0">
            <span className="font-serif rt flex items-baseline justify-between gap-4 text-[clamp(1.375rem,2.3cqi,1.75rem)] leading-[1.3] text-balance text-ink">
              <span>{item.title}</span>
              <span
                aria-hidden="true"
                className="nav-arrow text-[18px] shrink-0 font-sans"
              >
                &rarr;
              </span>
            </span>
            <span className="block mt-2 text-[16px] leading-[1.55] text-muted">
              {item.takeaway}
            </span>
            <span className="flex items-center gap-2 mt-3 text-[13px] text-muted">
              <Seal size="xs" decorative />
              <span>{item.topicTitle}</span>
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
}: InsightsExplorerProps) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const initialTopic = searchParams.get("topic") || "";

  const [query, setQuery] = useState(initialQuery);
  const [selectedTopic, setSelectedTopic] = useState(initialTopic);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedTopic && item.topicSlug !== selectedTopic) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.takeaway.toLowerCase().includes(q) ||
        item.topicTitle.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [items, query, selectedTopic]);

  return (
    <div>
      {/* Bottom-bordered search field */}
      <search className="mb-8">
        <form
          action="/insights"
          method="GET"
          onSubmit={(e) => e.preventDefault()}
          className="flex items-center gap-3 border-b border-ink py-2 min-h-[44px]"
        >
          <label htmlFor="insights-search" className="visually-hidden">
            Search insights
          </label>
          <input
            id="insights-search"
            name="q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search insights, tools, payment methods"
            autoComplete="off"
            className="flex-1 min-w-0 border-0 bg-transparent font-sans text-[17px] text-ink placeholder:text-muted py-1 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="btn-chip"
            >
              Clear
            </button>
          )}
        </form>
      </search>

      {/* Topic filter buttons */}
      <div
        className="flex flex-wrap items-center gap-2 mb-10"
        role="group"
        aria-label="Filter by topic"
      >
        <button
          type="button"
          onClick={() => setSelectedTopic("")}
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
              onClick={() => setSelectedTopic(active ? "" : topic.slug)}
              aria-pressed={active}
              className="btn-chip"
            >
              {topic.title}
            </button>
          );
        })}
      </div>

      <p className="text-small text-muted mb-4" aria-live="polite">
        Showing {filteredItems.length}{" "}
        {filteredItems.length === 1 ? "insight" : "insights"}
        {query.trim() ? ` for "${query.trim()}"` : ""}
      </p>

      <InsightsIndexList items={filteredItems} />
    </div>
  );
}
