import { products, type ShoppingItem } from "@/config/campaigns/christmas";

export const money = (n: number) => `$${n.toFixed(2)}`;
export const priceRange = ([lo, hi]: [number, number]) => (lo === hi ? money(lo) : `${money(lo)}–${money(hi)}`);
const whole = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

/** Lines and totals for an idea's shopping list. Unpriced items are left out of the total and counted. */
export function costSheet(items: ShoppingItem[]) {
  const lines = items.map((i) => {
    const p = products[i.product];
    const price = p.price as [number, number] | null;
    return { ...i, ...p, price, total: price ? ([price[0] * i.qty, price[1] * i.qty] as [number, number]) : null };
  });
  const priced = lines.filter((l) => l.total);
  const low = priced.reduce((n, l) => n + l.total![0], 0);
  const high = priced.reduce((n, l) => n + l.total![1], 0);
  return {
    lines,
    total: priced.length ? ([low, high] as [number, number]) : null,
    unpriced: lines.length - priced.length,
    /** Short label for cards, e.g. "$65–$150". */
    short: priced.length ? (Math.round(low) === Math.round(high) ? whole(low) : `${whole(low)}–${whole(high)}`) : null,
  };
}
