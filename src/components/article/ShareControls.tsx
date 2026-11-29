"use client";

import { useState } from "react";

interface ShareControlsProps {
  title: string;
  url: string;
}

export default function ShareControls({ title, url }: ShareControlsProps) {
  const [copied, setCopied] = useState(false);

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${title} — ${url}`)}`;

  const handleNativeShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // User cancelled or unsupported — fall back to copy
      }
    }
    handleCopy();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2 text-small font-sans">
      <button
        type="button"
        onClick={handleNativeShare}
        className="btn-chip"
      >
        Share
      </button>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener"
        className="btn-chip"
      >
        WhatsApp
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="btn-chip"
      >
        {copied ? "Link copied" : "Copy link"}
      </button>
      <span className="visually-hidden" role="status" aria-live="polite">
        {copied ? "Link copied to clipboard" : ""}
      </span>
    </div>
  );
}
