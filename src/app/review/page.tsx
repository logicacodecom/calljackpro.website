import type { Metadata } from "next";
import { ExternalLink, Star } from "lucide-react";
import { business } from "@/config/business";
import { reviewPath, reviewPlatforms } from "@/config/reviews";
import { pageMetadata } from "@/lib/seo";
import { Highlight } from "@/components/Highlight";

// Short link Jack texts customers after a job. Not for search results.
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Leave a Review",
    description: `Thanks for choosing ${business.name}! Leave a quick review on Google, Nextdoor or Yelp.`,
    path: reviewPath,
  }),
  robots: { index: false, follow: true },
};

export default function ReviewPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <p className="font-heading text-sm uppercase tracking-wide">Thank you!</p>
      <h1 className="mt-1 font-heading text-[2.4rem] leading-none sm:text-5xl">
        How did Jack <Highlight>do?</Highlight>
      </h1>
      <p className="mt-4 text-lg">
        Thanks for choosing {business.name}. A short, honest review helps your neighbors find a handyman and locksmith they can
        trust — and it only takes a minute. Pick whichever site you already use:
      </p>
      <ul className="mt-6 space-y-4">
        {reviewPlatforms.map((p, i) => (
          <li key={p.name}>
            <a
              href={p.writeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex min-h-16 items-center gap-4 rounded-[var(--radius-card)] border-2 border-ink p-5 transition-colors ${
                i === 0 ? "bg-brand hover:bg-brand/85" : "bg-paper hover:bg-cream"
              }`}
            >
              <Star aria-hidden className="size-7 shrink-0 fill-ink" />
              <span className="min-w-0 flex-1">
                <span className="block font-heading text-2xl">Review us on {p.name}</span>
                <span className="block text-base">{p.how}</span>
              </span>
              <ExternalLink aria-hidden className="size-5 shrink-0" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-muted">
        Something not right? Please call or text Jack at{" "}
        <a href={`tel:${business.phone.e164}`} className="font-bold text-ink underline">
          {business.phone.display}
        </a>{" "}
        so we can make it right.
      </p>
    </section>
  );
}
