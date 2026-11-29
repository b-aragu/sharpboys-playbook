import Link from "next/link";
import type { Insight } from "@/lib/types";
import { formatDisplayDate } from "@/lib/site";
import Seal from "@/components/ui/Seal";

interface RelatedInsightsProps {
  insights: Insight[];
  topicSlug: string;
  topicTitle: string;
}

export default function RelatedInsights({
  insights,
  topicSlug,
  topicTitle,
}: RelatedInsightsProps) {
  if (insights.length === 0) return null;

  return (
    <section
      className="mt-14 pt-8 section-rule"
      aria-labelledby="related-heading"
    >
      <h2
        id="related-heading"
        className="font-sans text-small font-medium text-tea mb-2"
      >
        Related
      </h2>

      <div className="border-t border-line">
        {insights.map((insight) => (
          <Link
            key={insight.slug}
            href={`/insights/${insight.slug}`}
            className="row-link"
          >
            <time
              dateTime={insight.lastChecked}
              className="flex-[0_0_120px] text-small leading-[1.8] text-muted"
            >
              {formatDisplayDate(insight.lastChecked)}
            </time>
            <span className="flex-[1_1_280px] min-w-0">
              <span className="font-serif rt flex items-baseline justify-between gap-4 text-[22px] leading-[1.35] text-ink">
                <span>{insight.title}</span>
                <span
                  aria-hidden="true"
                  className="nav-arrow text-[16px] shrink-0 font-sans"
                >
                  &rarr;
                </span>
              </span>
              <span className="block mt-1.5 text-[16px] leading-[1.5] text-muted">
                {insight.takeaway}
              </span>
              <span className="flex items-center gap-2 mt-2 text-[13px] text-muted">
                <Seal size="xs" decorative />
                <span>{insight.topic.title}</span>
              </span>
            </span>
          </Link>
        ))}
      </div>

      <p className="mt-8 flex flex-wrap gap-4 text-small font-sans">
        <Link href={`/topics/${topicSlug}`} className="btn-action">
          <span>More in {topicTitle}</span>
          <span aria-hidden="true" className="nav-arrow">
            &rarr;
          </span>
        </Link>
        <Link href="/start-here" className="btn-action-secondary">
          <span>Start here</span>
          <span aria-hidden="true" className="nav-arrow">
            &rarr;
          </span>
        </Link>
      </p>
    </section>
  );
}
