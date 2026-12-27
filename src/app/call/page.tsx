import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, KeyRound, MapPin, MessageCircleMore, Phone } from "lucide-react";
import { business, serviceAreaPages } from "@/config/business";
import { cn } from "@/lib/utils";
import hero from "../../../public/images/jack-hero-van.webp";

const title = "Need a handyman? Call Jack.";
const description = `Repairs, assembly, mounting and small projects around Tampa Bay. Free estimates. Locked out? Call 24/7: ${business.phone.display}.`;
const image = {
  url: "/images/og-call-handyman.jpg",
  width: 1200,
  height: 630,
  alt: `Need a handyman? Call Jack at ${business.phone.display}. Locked out? 24/7 help. Tampa Bay, Florida.`,
};

// Landing page for links shared on Nextdoor and other social posts. The title, description and
// image above are what the link card shows (image source: scripts/call-card/og.mjs).
// Public, but kept out of search results so it doesn't compete with /handyman.
export const metadata: Metadata = {
  title: { absolute: `${title} | ${business.name}` },
  description,
  alternates: { canonical: "/call" },
  openGraph: { type: "website", siteName: business.name, locale: "en_US", title, description, url: "/call", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
  robots: { index: false, follow: true },
};

const jobs = [
  "Door, drywall and trim repairs",
  "Furniture assembly",
  "TV, shelf and mirror mounting",
  "Light fixtures and ceiling fans (non-permit work)",
  "Blinds, curtain rods and hardware",
  "Rental punch lists and small projects",
];

// This page is Florida only.
const cities = serviceAreaPages.filter((a) => a.state === "FL").map((a) => a.city);

const smsHref = `sms:${business.phone.e164}?&body=${encodeURIComponent("Hi Jack, I need help with: ")}`;

const button =
  "flex min-h-16 w-full items-center justify-center gap-3 rounded-2xl border-2 border-ink px-5 py-3 font-display font-bold shadow-pop transition-transform active:translate-y-0.5 active:shadow-none";

export default function CallPage() {
  return (
    <div data-standalone-page className="flex min-h-dvh items-start justify-center bg-brand px-4 py-5 sm:items-center sm:py-12">
      <div className="w-full max-w-md overflow-hidden rounded-[1.75rem] border-2 border-ink bg-paper shadow-[0_6px_0_0_#111111]">
        <Image
          src={hero}
          alt="Jack from Call Jack Pro giving a thumbs-up in front of his service van"
          priority
          sizes="(min-width: 480px) 448px, 100vw"
          className="aspect-[2/1] w-full border-b-2 border-ink object-cover object-top"
        />

        <div className="px-5 pt-5 pb-6 sm:px-6">
          <p className="text-center font-display text-sm font-bold">{business.name} · Tampa Bay, Florida</p>
          <h1 className="mt-1 text-center font-heading text-[2.1rem] leading-[1.05]">
            Need a handyman? <span className="marker mt-2 inline-block whitespace-nowrap">Call Jack.</span>
          </h1>

          <div className="mt-5 space-y-3">
            <a href={business.phone.href} className={cn(button, "min-h-20 bg-brand")}>
              <Phone aria-hidden className="size-8 shrink-0" fill="currentColor" strokeWidth={1.5} />
              <span className="leading-tight">
                <span className="block text-lg">Call Jack now</span>
                <span className="block whitespace-nowrap text-2xl">{business.phone.display}</span>
              </span>
            </a>
            <a href={smsHref} data-track="text_click" className={cn(button, "bg-paper text-xl")}>
              <MessageCircleMore aria-hidden className="size-7 shrink-0" />
              Text Jack
            </a>
          </div>
          <p className="mt-3 text-center font-semibold">Free estimates. You talk to Jack, not a call center.</p>

          <section aria-labelledby="jobs-heading" className="mt-6">
            <h2 id="jobs-heading" className="font-heading text-xl">
              Handyman jobs
            </h2>
            <ul className="mt-2 space-y-1.5">
              {jobs.map((job) => (
                <li key={job} className="flex gap-2">
                  <Check aria-hidden className="mt-0.5 size-5 shrink-0" strokeWidth={3} />
                  {job}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="lockout-heading" className="mt-6 rounded-2xl bg-ink p-4 text-paper">
            <h2 id="lockout-heading" className="flex items-center gap-2 font-heading text-xl">
              <KeyRound aria-hidden className="size-6 shrink-0 text-brand" />
              Locked out?{business.hours.lockout247 && " Call 24/7."}
            </h2>
            <p className="mt-1">Home, business and car lockouts, plus rekeying and lock repair.</p>
            <a
              href={business.phone.href}
              className="mt-1 inline-flex min-h-11 items-center font-display text-lg font-bold text-brand underline underline-offset-4"
            >
              {business.phone.display}
            </a>
          </section>

          <section aria-labelledby="areas-heading" className="mt-6">
            <h2 id="areas-heading" className="flex items-center gap-2 font-heading text-xl">
              <MapPin aria-hidden className="size-5 shrink-0" />
              Where Jack works
            </h2>
            <p className="mt-1">{cities.join(", ")}</p>
          </section>

          <p className="mt-5 text-center">
            <Link href="/" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
              See the full website
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
