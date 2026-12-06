import Link from "next/link";
import { ArrowRight, ExternalLink, Star } from "lucide-react";
import { reviewPath, reviewPlatforms } from "@/config/reviews";
import { SectionHeading } from "@/components/sections/SectionHeading";

/** Links out to real reviews on each platform (no copied ratings or quotes). */
export function ReviewsSection() {
  if (reviewPlatforms.length === 0) return null;
  return (
    <section aria-labelledby="reviews-heading" className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
      <SectionHeading
        id="reviews-heading"
        title="Neighbors Recommend Jack"
        subtitle="Read what customers say about Call Jack Pro — straight from Google, Nextdoor and Yelp."
      />
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reviewPlatforms.map((p) => (
          <li key={p.name}>
            <a
              href={p.readUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-full items-center gap-4 rounded-[var(--radius-card)] border-2 border-ink bg-paper p-5 transition-colors hover:bg-cream"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand">
                <Star aria-hidden className="size-6 fill-ink" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-heading text-xl">Reviews on {p.name}</span>
                <span className="block text-sm text-muted">Opens {p.name} in a new tab</span>
              </span>
              <ExternalLink aria-hidden className="size-5 shrink-0" />
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-center text-lg">
        Worked with Jack?{" "}
        <Link href={reviewPath} className="inline-flex min-h-11 items-center gap-1 font-bold underline">
          Leave a review <ArrowRight aria-hidden className="size-4" />
        </Link>
      </p>
    </section>
  );
}
