import { ExternalLink, ShoppingCart } from "lucide-react";
import { christmasCampaign as campaign, type ShoppingItem } from "@/config/campaigns/christmas";
import { costSheet, priceRange } from "@/lib/shopping";

/** Shopping list + estimated materials cost for one idea (customer-bought decorations; not Call Jack Pro prices). */
export function CostSheet({ items, headingId }: { items: ShoppingItem[]; headingId: string }) {
  const sheet = costSheet(items);
  return (
    <section aria-labelledby={headingId} className="overflow-hidden rounded-[var(--radius-card)] border-2 border-ink">
      <div className="flex items-center gap-2 border-b-2 border-ink bg-cream px-5 py-4 sm:px-6">
        <ShoppingCart aria-hidden className="size-6 shrink-0" />
        <h2 id={headingId} className="font-heading text-2xl">
          Shopping list &amp; cost sheet
        </h2>
      </div>
      <ul className="divide-y divide-ink/15">
        {sheet.lines.map((l) => (
          <li key={l.product} className="grid gap-1 px-5 py-3 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-4 sm:px-6">
            <div className="min-w-0">
              <p className="font-bold">
                {l.qty} × {l.name}
              </p>
              <p className="text-sm text-muted">
                <a
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center gap-1 font-semibold text-ink underline"
                >
                  Find it at {l.store}
                  <ExternalLink aria-hidden className="size-3.5" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                {l.note && <> · {l.note}</>}
                {l.price && l.qty > 1 && <> · {priceRange(l.price)} each</>}
              </p>
            </div>
            <p className="font-bold tabular-nums sm:text-right">
              {l.total ? priceRange(l.total) : <span className="font-semibold text-muted">Check price</span>}
            </p>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-t-2 border-ink bg-mist px-5 py-4 sm:px-6">
        <p className="font-heading text-xl">Estimated materials</p>
        <p className="font-heading text-2xl tabular-nums">
          {sheet.total ? priceRange(sheet.total) : "Check prices"}
          {sheet.total && sheet.unpriced > 0 && (
            <span className="block text-right text-sm"> + {sheet.unpriced} item(s) to price</span>
          )}
        </p>
      </div>
      <p className="px-5 py-4 text-sm text-muted sm:px-6">
        Example for a typical single-story Florida home. Store prices found in {campaign.pricesChecked} (sale and regular prices)
        change often — check the store before buying. Links are for convenience; Call Jack Pro isn&rsquo;t affiliated with these
        stores. Already have your decorations? Jack can install them — free estimate.
      </p>
    </section>
  );
}
