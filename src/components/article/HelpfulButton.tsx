"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

interface HelpfulButtonProps {
  articleSlug: string;
}

function subscribeStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("helpful-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("helpful-change", callback);
  };
}

export default function HelpfulButton({ articleSlug }: HelpfulButtonProps) {
  const storageKey = `helpful:${articleSlug}`;

  const hasVoted = useSyncExternalStore(
    subscribeStorage,
    () => window.localStorage.getItem(storageKey) === "1",
    () => false
  );

  const [count, setCount] = useState<number | null>(null);
  const [statusMessage, setStatusMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`/api/helpful?slug=${encodeURIComponent(articleSlug)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((raw: unknown) => {
        const data = raw as { count?: number } | null;
        if (active && typeof data?.count === "number") {
          setCount(data.count);
        }
      })
      .catch(() => {
        // Silent fail — button still works optimistically
      });
    return () => {
      active = false;
    };
  }, [articleSlug]);

  const handleClick = async () => {
    if (hasVoted || isSubmitting) return;

    setIsSubmitting(true);
    window.localStorage.setItem(storageKey, "1");
    window.dispatchEvent(new Event("helpful-change"));
    setCount((prev) => (prev ?? 0) + 1);
    setStatusMessage("Marked as helpful. Thank you.");

    try {
      const res = await fetch("/api/helpful", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: articleSlug }),
      });
      if (res.ok) {
        const data = (await res.json()) as { count?: number };
        if (typeof data.count === "number") {
          setCount(data.count);
        }
      }
    } catch {
      // Keep optimistic local state
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={hasVoted}
        disabled={isSubmitting}
        className="enso"
      >
        <span className="enso-circle" aria-hidden="true" />
        <span>This helped</span>
        {count !== null && count > 0 && (
          <span className="text-muted font-normal">({count})</span>
        )}
      </button>

      <noscript>
        <form action="/api/helpful" method="POST" className="inline">
          <input type="hidden" name="slug" value={articleSlug} />
          <button
            type="submit"
            className="font-sans text-small text-ink underline underline-offset-4 py-2 px-1"
          >
            Mark helpful
          </button>
        </form>
      </noscript>

      <span className="text-small text-muted" role="status" aria-live="polite">
        {statusMessage}
      </span>
    </div>
  );
}
