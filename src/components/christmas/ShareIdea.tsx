"use client";

import { useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import { trackEvent } from "@/components/Analytics";

const btn =
  "inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-ink bg-paper px-4 text-sm font-bold hover:bg-cream";

/** Share an idea page: native share sheet, Facebook, Pinterest, or copy link. URLs carry UTM tags for GA4. */
export function ShareIdea({ url, title, image }: { url: string; title: string; image: string }) {
  const [copied, setCopied] = useState(false);
  const tagged = (source: string) => `${url}?utm_source=${source}&utm_medium=social&utm_campaign=christmas-2026`;
  const track = (method: string) =>
    trackEvent("share", {
      method,
      content_type: "christmas_idea",
      item_id: url,
    });

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        className={btn}
        onClick={async () => {
          const shareUrl = tagged("share");
          try {
            if (navigator.share) {
              await navigator.share({ title, url: shareUrl });
              track("native");
              return;
            }
            await navigator.clipboard.writeText(shareUrl);
            setCopied(true);
            track("copy");
          } catch {}
        }}
      >
        {copied ? <Check aria-hidden className="size-4" /> : <Share2 aria-hidden className="size-4" />}
        {copied ? "Link copied" : "Share"}
      </button>
      <a
        className={btn}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("facebook")}
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(tagged("facebook"))}`}
      >
        Facebook<span className="sr-only"> (opens in a new tab)</span>
      </a>
      <a
        className={btn}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("pinterest")}
        href={`https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(tagged("pinterest"))}&media=${encodeURIComponent(image)}&description=${encodeURIComponent(title)}`}
      >
        Pinterest<span className="sr-only"> (opens in a new tab)</span>
      </a>
      <button
        type="button"
        className={btn}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(tagged("copy"));
            setCopied(true);
            track("copy");
          } catch {}
        }}
      >
        <Link2 aria-hidden className="size-4" />
        Copy link
      </button>
      <span role="status" className="sr-only">
        {copied ? "Link copied to clipboard" : ""}
      </span>
    </div>
  );
}
