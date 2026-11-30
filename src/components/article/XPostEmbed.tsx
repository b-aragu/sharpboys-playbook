"use client";

import { useEffect, useState } from "react";

interface XPostEmbedProps {
  tweetId: string;
  title: string;
  url: string;
}

export default function XPostEmbed({ tweetId, title, url }: XPostEmbedProps) {
  const [height, setHeight] = useState<number>(360);
  const [loaded, setLoaded] = useState(false);
  const frameId = `x-embed-${tweetId}`;

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (
        event.origin !== "https://platform.twitter.com" &&
        event.origin !== "https://platform.x.com"
      ) {
        return;
      }

      let payload: unknown = event.data;
      if (typeof payload === "string") {
        try {
          payload = JSON.parse(payload);
        } catch {
          return;
        }
      }

      const embed = (
        payload as {
          "twttr.embed"?: {
            method?: string;
            id?: string;
            params?: Array<{
              height?: number;
              data?: { tweet_id?: string };
            }>;
          };
        }
      )?.["twttr.embed"];

      if (!embed) return;

      const param = embed.params?.[0];
      const msgTweetId = param?.data?.tweet_id;
      const matchesInstance = msgTweetId === tweetId || embed.id === frameId;

      if (!matchesInstance) return;

      if (embed.method === "twttr.private.resize" && typeof param?.height === "number" && param.height > 120) {
        setHeight(Math.ceil(param.height));
        setLoaded(true);
      } else if (embed.method === "twttr.private.rendered") {
        setLoaded(true);
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [tweetId, frameId]);

  const src = `https://platform.twitter.com/embed/Tweet.html?id=${encodeURIComponent(
    tweetId
  )}&theme=light&dnt=true&lang=en&frame=true&hideThread=false`;

  return (
    <div className="mt-3 w-full border border-line bg-paper-deep/45 p-3 md:p-4">
      <div className="flex items-center justify-between gap-2 pb-2 mb-3 border-b border-line font-sans text-[11px] uppercase tracking-[0.08em] text-muted">
        <span>Embedded X Post</span>
        <a
          href={url}
          target="_blank"
          rel="noopener"
          className="text-ink hover:text-seal transition-colors"
        >
          Open thread &#8599;
        </a>
      </div>
      <div className="mx-auto w-full max-w-[550px] overflow-hidden bg-paper">
        <iframe
          id={frameId}
          title={title}
          src={src}
          loading="lazy"
          allow="autoplay; fullscreen"
          referrerPolicy="no-referrer-when-downgrade"
          style={{ width: "100%", height: `${height}px`, border: 0, display: "block" }}
          className={loaded ? "opacity-100 transition-opacity duration-200" : "opacity-95"}
        />
      </div>
    </div>
  );
}
