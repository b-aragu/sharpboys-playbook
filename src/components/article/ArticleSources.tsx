import type { Source } from "@/lib/types";
import { formatDisplayDate } from "@/lib/site";
import XPostEmbed from "./XPostEmbed";

interface ArticleSourcesProps {
  sources: Source[];
}

const typeLabels: Record<Source["type"], string> = {
  official: "Official",
  reference: "Reference",
  tool: "Tool",
  article: "Article",
};

function extractTweetId(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
    if (host !== "x.com" && host !== "twitter.com") return null;
    const match = parsed.pathname.match(/\/status\/(\d+)/);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}

export default function ArticleSources({ sources }: ArticleSourcesProps) {
  if (!sources || sources.length === 0) return null;

  return (
    <section
      className="mt-14 pt-8 section-rule"
      aria-labelledby="sources-heading"
    >
      <div className="flex items-baseline justify-between gap-4 mb-4">
        <h2
          id="sources-heading"
          className="font-sans text-small font-medium uppercase tracking-[0.06em] text-tea m-0"
        >
          Verified Sources
        </h2>
        <span className="font-sans text-small text-muted">
          {sources.length} {sources.length === 1 ? "source" : "sources"}
        </span>
      </div>
      <ul className="border-t border-line m-0 p-0 list-none">
        {sources.map((source) => {
          const tweetId = extractTweetId(source.url);
          return (
            <li
              key={source.url}
              className="py-4 border-b border-line"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener"
                  className="font-serif text-body text-ink underline decoration-ochre/70 underline-offset-4 decoration-1 hover:text-seal hover:decoration-seal"
                >
                  {source.title}{" "}
                  <span aria-hidden="true" className="text-ochre font-sans text-small">
                    &#8599;
                  </span>
                </a>
                <span className="inline-flex items-center gap-2 font-sans text-[12px] text-muted">
                  <span className="border border-line bg-paper-deep/60 px-2 py-0.5 text-tea font-medium">
                    {typeLabels[source.type]}
                  </span>
                  {source.date && (
                    <span>Checked {formatDisplayDate(source.date)}</span>
                  )}
                </span>
              </div>
              {tweetId && (
                <XPostEmbed
                  tweetId={tweetId}
                  title={source.title}
                  url={source.url}
                />
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
