"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";

interface SearchResult {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categorySlug: string;
  date: string;
  readingTime: string;
}

interface SearchDialogProps {
  isOpen: boolean;
  onClose: () => void;
  initialResults?: SearchResult[];
}

const SEARCH_INDEX_URL = "/search-index.json";

export default function SearchDialog({ isOpen, onClose, initialResults = [] }: SearchDialogProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>(initialResults);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const searchIndexRef = useRef<SearchResult[] | null>(null);

  // Load search index on mount
  useEffect(() => {
    const loadIndex = async () => {
      try {
        const res = await fetch(SEARCH_INDEX_URL);
        if (res.ok) {
          const data = await res.json();
          searchIndexRef.current = data;
        }
      } catch {
        // Search index not available, will use initialResults
      }
    };
    loadIndex();
  }, []);

  // Perform search
  const performSearch = useCallback((searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      setHasSearched(false);
      return;
    }

    setIsLoading(true);
    setHasSearched(true);

    // Simulate search delay for better UX
    setTimeout(() => {
      const index = searchIndexRef.current ?? initialResults;
      const lowerQuery = searchQuery.toLowerCase();

      const scored = index.map((item) => {
        let score = 0;
        const titleLower = item.title.toLowerCase();
        const excerptLower = item.excerpt.toLowerCase();
        const categoryLower = item.category.toLowerCase();

        // Title matches
        if (titleLower.includes(lowerQuery)) score += 10;
        if (titleLower.startsWith(lowerQuery)) score += 5;

        // Category matches
        if (categoryLower.includes(lowerQuery)) score += 3;

        // Excerpt matches
        if (excerptLower.includes(lowerQuery)) score += 1;

        // Word boundary matches
        const words = lowerQuery.split(/\s+/);
        words.forEach((word) => {
          if (titleLower.includes(word)) score += 2;
          if (excerptLower.includes(word)) score += 1;
        });

        return { ...item, score };
      });

      const filtered = scored
        .filter((item) => item.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 10)
        .map(({ score, ...item }) => item);

      setResults(filtered);
      setSelectedIndex(-1);
      setIsLoading(false);
    }, 50);
  }, [initialResults]);

  useEffect(() => {
    performSearch(query);
  }, [query, performSearch]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case "Escape":
          onClose();
          break;
        case "ArrowDown":
          e.preventDefault();
          setSelectedIndex((prev) => Math.min(prev + 1, results.length - 1));
          break;
        case "ArrowUp":
          e.preventDefault();
          setSelectedIndex((prev) => Math.max(prev - 1, -1));
          break;
        case "Enter":
          if (selectedIndex >= 0 && results[selectedIndex]) {
            window.location.href = `/insights/${results[selectedIndex].slug}`;
            onClose();
          }
          break;
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, results, selectedIndex, onClose]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (resultsRef.current && !resultsRef.current.contains(e.target as Node)) {
        // Don't close if clicking on input
        if (e.target === inputRef.current) return;
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!isOpen) return null;

  const portalContent = (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Search SharpBoys Playbook"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Search Panel */}
      <div
        ref={resultsRef}
        className="relative w-full max-w-2xl mx-auto mt-20 md:mt-32 bg-white dark:bg-[#0B0F2A] border border-[#DDE0EE] dark:border-[#2A305A] rounded-xl shadow-elevated overflow-hidden animate-slide-down"
      >
        {/* Search Input */}
        <div className="p-4 md:p-6 border-b border-[#DDE0EE] dark:border-[#2A305A]">
          <label htmlFor="search-input" className="visually-hidden">
            Search articles
          </label>
          <div className="relative">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5B6085] dark:text-[#8A90B8]"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              ref={inputRef}
              id="search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") onClose();
              }}
              placeholder="Search articles, categories, topics…"
              className="w-full pl-12 pr-4 py-3 text-lg bg-transparent border-0 focus:outline-none font-ui text-[#0E1330] dark:text-[#F2F3FA] placeholder-[#5B6085] dark:placeholder-[#8A90B8]"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#5B6085] dark:text-[#8A90B8] hover:text-[#16248F] dark:hover:text-[#4A5BD0] transition-colors"
                aria-label="Clear search"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto">
          {isLoading && (
            <div className="p-6 text-center text-[#5B6085] dark:text-[#8A90B8]">
              <svg className="animate-spin mx-auto h-6 w-6 text-[#16248F] dark:text-[#4A5BD0]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <p className="mt-2 font-ui">Searching…</p>
            </div>
          )}

          {hasSearched && !isLoading && results.length === 0 && (
            <div className="p-6 text-center">
              <svg className="mx-auto h-12 w-12 text-[#DDE0EE] dark:text-[#2A305A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <p className="mt-3 font-ui text-[#5B6085] dark:text-[#8A90B8]">
                No results for &ldquo;<span className="font-semibold text-[#0E1330] dark:text-[#F2F3FA]">{query}</span>&rdquo;
              </p>
              <p className="mt-1 text-sm font-ui text-[#5B6085] dark:text-[#8A90B8]">
                Try different keywords or browse <a href="/categories" className="link">categories</a>
              </p>
            </div>
          )}

          {hasSearched && !isLoading && results.length > 0 && (
            <ul className="divide-y divide-[#DDE0EE] dark:divide-[#2A305A]" role="listbox">
              {results.map((result, index) => (
                <li key={result.slug} role="option" aria-selected={index === selectedIndex}>
                  <a
                    href={`/insights/${result.slug}`}
                    onClick={onClose}
                    className={`block p-4 md:p-5 transition-colors ${
                      index === selectedIndex
                        ? "bg-[#16248F]/5 dark:bg-[#4A5BD0]/5"
                        : "hover:bg-[#F2F3FA] dark:hover:bg-[#1E2560]"
                    }`}
                  >
                    <div className="flex flex-wrap items-start gap-3">
                      <span
                        className="flex-shrink-0 px-2 py-0.5 text-xs font-ui font-medium text-[#16248F] dark:text-[#4A5BD0] bg-[#16248F]/10 dark:bg-[#4A5BD0]/10 rounded-full"
                      >
                        {result.category}
                      </span>
                      <time className="flex-shrink-0 text-sm font-ui text-[#5B6085] dark:text-[#8A90B8] ml-auto">
                        {result.readingTime}
                      </time>
                    </div>
                    <h3 className="mt-2 font-display text-lg md:text-xl font-normal text-[#0E1330] dark:text-[#F2F3FA] leading-tight">
                      {result.title}
                    </h3>
                    <p className="mt-2 text-sm font-ui text-[#5B6085] dark:text-[#8A90B8] line-clamp-2">
                      {result.excerpt}
                    </p>
                  </a>
                </li>
              ))}
            </ul>
          )}

          {!hasSearched && !isLoading && (
            <div className="p-6 text-center">
              <svg className="mx-auto h-12 w-12 text-[#DDE0EE] dark:text-[#2A305A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <p className="mt-3 font-ui text-[#5B6085] dark:text-[#8A90B8]">
                Start typing to search articles…
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {["AI & Creation", "Remote Work", "Automation", "Digital Skills", "Tools & Resources", "Money & Opportunities"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setQuery(cat);
                      performSearch(cat);
                    }}
                    className="px-3 py-1.5 text-sm font-ui text-[#16248F] dark:text-[#4A5BD0] bg-[#16248F]/10 dark:bg-[#4A5BD0]/10 rounded-full hover:bg-[#16248F]/20 dark:hover:bg-[#4A5BD0]/20 transition-colors"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Hint */}
        <div className="px-4 py-3 border-t border-[#DDE0EE] dark:border-[#2A305A] bg-[#F9FAFC] dark:bg-[#0E1330]">
          <p className="text-xs font-ui text-[#5B6085] dark:text-[#8A90B8] text-center">
            <kbd className="px-1.5 py-0.5 bg-white dark:bg-[#1E2560] border border-[#DDE0EE] dark:border-[#2A305A] rounded text-[#0E1330] dark:text-[#F2F3FA]">Esc</kbd>{" "}
            to close &nbsp;|&nbsp;
            <kbd className="px-1.5 py-0.5 bg-white dark:bg-[#1E2560] border border-[#DDE0EE] dark:border-[#2A305A] rounded text-[#0E1330] dark:text-[#F2F3FA]">↑</kbd>
            <kbd className="px-1.5 py-0.5 bg-white dark:bg-[#1E2560] border border-[#DDE0EE] dark:border-[#2A305A] rounded text-[#0E1330] dark:text-[#F2F3FA]">↓</kbd>{" "}
            to navigate &nbsp;|&nbsp;
            <kbd className="px-1.5 py-0.5 bg-white dark:bg-[#1E2560] border border-[#DDE0EE] dark:border-[#2A305A] rounded text-[#0E1330] dark:text-[#F2F3FA]">Enter</kbd>{" "}
            to open
          </p>
        </div>
      </div>
    </div>
  );

  return createPortal(portalContent, document.body);
}