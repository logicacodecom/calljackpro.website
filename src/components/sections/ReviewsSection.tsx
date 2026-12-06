import Link from "next/link";
import { ArrowRight, ExternalLink, Star } from "lucide-react";
import { approvedTestimonials, googleRating, readPlatforms, reviewPath } from "@/config/reviews";
import { SectionHeading } from "@/components/sections/SectionHeading";

/** Links out to real reviews on each platform (no copied ratings or quotes). */
export function ReviewsSection() {
  if (readPlatforms.length === 0) return null;
  return (
    <section aria-labelledby="reviews-heading" className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
      <SectionHeading
        id="reviews-heading"
        title="Neighbors Recommend Jack"
        subtitle={`Read what customers say about Call Jack Pro — straight from ${readPlatforms.map((p) => p.name).join(" and ")}.`}
      />
      <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 text-lg">
        <span aria-hidden className="flex">
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} className={`size-5 ${i < googleRating.stars ? "fill-brand text-ink" : "text-ink/40"}`} />
          ))}
        </span>
        <span>
          <strong>{googleRating.stars.toFixed(1)} on Google</strong> · {googleRating.count} reviews
        </span>
        <span className="text-sm text-muted">(as of {googleRating.asOf})</span>
      </p>
      {approvedTestimonials.length > 0 && (
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {approvedTestimonials.map((t) => (
            <li key={t.name}>
              <figure className="flex h-full flex-col rounded-[var(--radius-card)] bg-cream p-5">
                <blockquote className="flex-1 text-lg italic">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-3 text-sm">
                  <strong>{t.name}</strong> ·{" "}
                  <a href={t.url} target="_blank" rel="noopener noreferrer" className="underline">
                    {t.source === "Google" ? "Google review" : "Nextdoor recommendation"}
                  </a>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )}
      <ul className="mx-auto mt-6 grid max-w-4xl gap-4 sm:grid-cols-2">
        {readPlatforms.map((p) => (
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
