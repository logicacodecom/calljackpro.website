import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Globe, Phone, Star } from "lucide-react";
import { business } from "@/config/business";
import { reviewPath } from "@/config/reviews";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { ConnectScanTracker } from "@/components/ConnectScanTracker";
import portrait from "../../../public/images/jack-portrait.webp";

// Business-card QR destination. Public, but kept out of search results.
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Connect with Call Jack Pro",
    description: `Call ${business.name}, visit our website, or leave a review — locksmith, handyperson and lighting & décor services.`,
    path: "/connect",
  }),
  robots: { index: false, follow: true },
};

const button =
  "flex min-h-16 w-full items-center gap-4 rounded-2xl border-2 border-ink px-5 py-3 text-left font-display text-xl font-bold shadow-pop transition-transform active:translate-y-0.5 active:shadow-none sm:text-2xl";

export default function ConnectPage() {
  return (
    <div data-standalone-page className="flex min-h-dvh items-start justify-center bg-brand px-4 py-8 sm:items-center sm:py-12">
      <ConnectScanTracker />
      <section
        aria-labelledby="connect-heading"
        className="w-full max-w-md overflow-hidden rounded-[1.75rem] border-2 border-ink bg-paper shadow-[0_6px_0_0_#111111]"
      >
        <div className="relative bg-black px-6 pt-6 text-center">
          <Image
            src={portrait}
            alt="Jack, the Call Jack Pro technician, smiling with arms crossed and a tool belt"
            priority
            sizes="176px"
            className="mx-auto h-auto w-44"
          />
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-1.5 bg-brand" />
        </div>

        <div className="px-6 pt-5 pb-7 text-center">
          <h1 id="connect-heading" className="font-heading leading-none">
            <span className="block text-[2.6rem]" style={{ fontWeight: 800, letterSpacing: "-0.04em" }}>
              {business.name}
            </span>
            <svg viewBox="0 0 200 12" className="mx-auto mt-0.5 h-2.5 w-52" aria-hidden focusable="false">
              <path d="M4 8C60 2 140 2 196 6" stroke="#FFCC00" strokeWidth="6" strokeLinecap="round" fill="none" />
            </svg>
          </h1>
          <p className="mt-3 font-display text-base font-semibold">
            <span className="whitespace-nowrap">Locksmith · Handyperson</span> ·{" "}
            <span className="whitespace-nowrap">Lighting &amp; Décor</span>
          </p>
          <p className="mt-1 text-sm text-muted">24/7 emergency lockouts · Free estimates</p>

          <a
            href={business.phone.href}
            data-track="click_to_call"
            className="mt-4 inline-block border-b-4 border-brand font-heading text-3xl tracking-tight"
          >
            {business.phone.display}
          </a>

          <nav aria-label="Connect with Call Jack Pro" className="mt-6 space-y-3">
            <a href={business.phone.href} data-track="click_to_call" className={cn(button, "bg-brand")}>
              <Phone aria-hidden className="size-7 shrink-0" fill="currentColor" strokeWidth={1.5} />
              <span className="flex-1">Call Us Now</span>
              <span className="sr-only"> at {business.phone.display}</span>
            </a>
            <Link href="/" data-track="visit_website" className={cn(button, "bg-paper")}>
              <Globe aria-hidden className="size-7 shrink-0" />
              <span className="flex-1">Visit Our Website</span>
            </Link>
            <Link href={reviewPath} data-track="review_click" className={cn(button, "bg-ink text-paper")}>
              <Star aria-hidden className="size-7 shrink-0 fill-brand text-brand" />
              <span className="flex-1">Review Us on Google</span>
            </Link>
          </nav>

          <p className="mt-6 text-sm font-semibold text-muted">calljackpro.com</p>
        </div>
      </section>
    </div>
  );
}
