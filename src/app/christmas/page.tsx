import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, Camera, Check, Lightbulb, MapPin, Phone, ShieldCheck } from "lucide-react";
import { christmasCampaign as campaign } from "@/config/campaigns/christmas";
import { business } from "@/config/business";
import { pageMetadata } from "@/lib/seo";
import { costSheet } from "@/lib/shopping";
import { isLeadDeliveryConfigured } from "@/lib/lead-delivery";
import { JsonLd, breadcrumbJsonLd } from "@/lib/structured-data";
import { Button } from "@/components/ui/button";
import { CallButton } from "@/components/PrimaryCTA";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { BulbString } from "@/components/christmas/BulbString";
import { CampaignStatus } from "@/components/christmas/CampaignStatus";
import { ChristmasEstimateForm } from "@/components/christmas/ChristmasEstimateForm";
import { EstimateFormWithParams } from "@/components/christmas/EstimateFormWithParams";
import { lookHref, serviceHref, serviceIcons } from "@/components/christmas/serviceIcons";

const { hero, seo } = campaign;

const base = pageMetadata({
  title: seo.title,
  description: seo.description,
  path: campaign.path,
});
const ogImage = {
  url: seo.ogImage,
  width: 1200,
  height: 630,
  alt: `${seo.title} — ${business.name}`,
};
export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, images: [ogImage] },
  twitter: { ...base.twitter, images: [ogImage.url] },
};

const red = "#D62839";
const green = "#2E8B3E";

export default function ChristmasPage() {
  const url = `${business.siteUrl}${campaign.path}`;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Christmas light installation & holiday decorating",
          serviceType: "Christmas light and decoration installation",
          description: seo.description,
          url,
          image: `${business.siteUrl}${seo.ogImage}`,
          provider: { "@id": `${business.siteUrl}/#business` },
          areaServed: campaign.areas.map((name) => ({
            "@type": "Place",
            name: `${name}, FL`,
          })),
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Christmas services",
            itemListElement: campaign.services.map((s) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: s.title,
                description: s.text,
              },
            })),
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: seo.ideasTitle,
          itemListElement: campaign.ideas.map((idea) => ({
            "@type": "ListItem",
            position: idea.day,
            name: idea.title,
            url: `${business.siteUrl}/christmas/ideas/${idea.slug}`,
          })),
        }}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Christmas", path: campaign.path }])} />

      {/* Hero */}
      <section aria-labelledby="xmas-hero" className="relative overflow-hidden bg-night text-paper">
        <BulbString className="absolute inset-x-0 top-0 z-10" count={30} />
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 pt-10 pb-8 sm:px-6 md:grid-cols-[1fr_1.1fr] md:pt-14 md:pb-12 lg:px-8">
          <div className="min-w-0">
            <p
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 font-display text-xs font-bold uppercase tracking-wide sm:text-sm"
              style={{ background: red }}
            >
              <span aria-hidden>★</span>
              {hero.eyebrow}
            </p>
            <h1 id="xmas-hero" className="mt-3 font-heading text-[2.4rem] leading-[1] sm:text-6xl lg:text-[4.2rem]">
              <span className="block">{hero.headline}</span>
              <span className="mt-2 inline-block -skew-x-6 rounded-lg bg-brand px-3 py-1 text-ink">
                <span className="inline-block skew-x-6">{hero.highlight}</span>
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-paper/90 sm:text-xl">{hero.text}</p>
            <p className="mt-4 font-display text-xl font-bold italic sm:text-2xl">
              <span style={{ color: "#7BD389" }}>{hero.valueProp}</span>
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href={hero.primaryCta.href}>
                  {hero.primaryCta.label}
                  <ArrowRight aria-hidden />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
                <a href={hero.secondaryCta.href}>
                  <Lightbulb aria-hidden />
                  {hero.secondaryCta.label}
                </a>
              </Button>
            </div>
            <p className="mt-4 flex flex-wrap items-center gap-x-2 text-sm font-semibold text-paper/85">
              <Phone aria-hidden className="size-4" fill="currentColor" strokeWidth={1.5} />
              Or call / text{" "}
              <a href={business.phone.href} className="font-bold text-brand underline">
                {business.phone.display}
              </a>
            </p>
            <CampaignStatus className="mt-2 text-sm text-paper/75" />
          </div>
          <figure className="min-w-0">
            <Image
              src={hero.image.src}
              width={hero.image.width}
              height={hero.image.height}
              alt={hero.image.alt}
              priority
              sizes="(min-width: 768px) 55vw, 100vw"
              className="h-auto w-full rounded-[var(--radius-card)] border-2 border-paper/20"
            />
            <figcaption className="mt-1.5 text-xs text-paper/60">Illustration — not a photo of a completed job.</figcaption>
          </figure>
        </div>
        <div
          aria-hidden
          className="h-2 bg-[repeating-linear-gradient(90deg,#D62839_0_24px,#fff_24px_48px,#2E8B3E_48px_72px,#fff_72px_96px)]"
        />
      </section>

      {/* Positioning */}
      <section aria-labelledby="how-heading" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 id="how-heading" className="font-heading text-3xl leading-tight sm:text-5xl">
          {campaign.positioning.headline}
        </h2>
        <p className="mt-3 max-w-3xl text-lg">{campaign.positioning.text}</p>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {campaign.positioning.steps.map((s, i) => (
            <li key={s.title} className="rounded-[var(--radius-card)] border-2 border-ink p-5">
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-brand font-heading text-xl">
                {i + 1}
              </span>
              <h3 className="mt-3 font-heading text-xl">{s.title}</h3>
              <p className="mt-1">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 flex gap-3 rounded-[var(--radius-card)] bg-cream p-5 text-lg">
          <Lightbulb aria-hidden className="mt-1 size-6 shrink-0" style={{ color: green }} />
          <span>{campaign.positioning.helpChoosing}</span>
        </p>
      </section>

      {/* Services */}
      <section aria-labelledby="services-heading" className="border-y border-ink/10 bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="font-heading text-sm uppercase tracking-wide">Christmas services</p>
          <h2 id="services-heading" className="mt-1 font-heading text-3xl sm:text-5xl">
            What Jack can do for your holidays
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {campaign.services.map((s) => {
              const Icon = serviceIcons[s.id];
              return (
                <li
                  key={s.id}
                  id={s.id}
                  className="flex scroll-mt-24 flex-col rounded-[var(--radius-card)] border-2 border-ink bg-paper p-5"
                >
                  <span className="inline-flex size-12 items-center justify-center rounded-xl bg-ink text-brand">
                    <Icon aria-hidden className="size-7" />
                  </span>
                  <h3 className="mt-3 font-heading text-xl">{s.title}</h3>
                  <p className="mt-1 flex-1">{s.text}</p>
                  <Link
                    href={serviceHref(s.id)}
                    className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-bold underline underline-offset-4"
                  >
                    Free estimate
                    <span className="sr-only"> for {s.title.toLowerCase()}</span>
                    <ArrowRight aria-hidden className="size-4" />
                  </Link>
                </li>
              );
            })}
            <li className="flex flex-col justify-center rounded-[var(--radius-card)] border-2 border-dashed border-ink bg-paper p-5">
              {campaign.offers.map((o) => (
                <div key={o.title} className="mt-3 first:mt-0">
                  <h3 className="font-heading text-xl">{o.title}</h3>
                  <p className="mt-1">{o.text}</p>
                </div>
              ))}
            </li>
          </ul>
          <p className="mt-6 text-lg">
            Lights aren&rsquo;t just for Christmas. Jack also installs patio string lights, wedding and event lighting, and party
            décor all year —{" "}
            <Link
              href="/services/lighting-and-decor"
              className="inline-flex min-h-11 items-center gap-1 font-bold underline decoration-brand decoration-2 underline-offset-4"
            >
              see Lighting &amp; Décor Installation
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </p>
        </div>
      </section>

      {/* Free estimate + safety */}
      <section
        aria-labelledby="estimate-promo"
        className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-2 lg:px-8"
      >
        <div className="rounded-[var(--radius-card)] border-2 border-ink bg-brand p-6 sm:p-8">
          <Camera aria-hidden className="size-9" />
          <h2 id="estimate-promo" className="mt-2 font-heading text-3xl sm:text-4xl">
            Free Estimate
          </h2>
          <p className="mt-2 text-lg font-semibold">Send us a picture of your home for a personalized quote.</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="dark" size="md">
              <a href="#estimate">
                Request online
                <ArrowRight aria-hidden />
              </a>
            </Button>
            <Button asChild variant="outline" size="md">
              <a href={`sms:${business.phone.e164}`}>Text a photo to {business.phone.display}</a>
            </Button>
          </div>
        </div>
        <div className="rounded-[var(--radius-card)] border-2 border-ink p-6 sm:p-8">
          <ShieldCheck aria-hidden className="size-9" style={{ color: green }} />
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl">Safe, simple, no surprises</h2>
          <ul className="mt-3 space-y-2">
            {campaign.safetyPromise.map((t) => (
              <li key={t} className="flex gap-2">
                <Check aria-hidden className="mt-1 size-5 shrink-0" style={{ color: green }} />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 12 ideas */}
      <section id="ideas" aria-labelledby="ideas-heading" className="scroll-mt-20 bg-night text-paper">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="font-heading text-sm uppercase tracking-wide text-brand">{seo.ideasTagline}</p>
          <h2 id="ideas-heading" className="mt-1 font-heading text-3xl sm:text-5xl">
            {seo.ideasTitle}
          </h2>
          <div className="mt-3 max-w-3xl space-y-2 text-lg text-paper/85">
            <p>
              It starts with a dark house on a bright street. Day by day, one idea at a time, it becomes the house the neighbors
              slow down for — a lit roofline, glowing palms, a welcoming porch, a candy-cane path — and in January it all comes
              down neatly, ready for next year.
            </p>
            <p className="text-base">
              Each idea is a short story with a shopping list, store links and an estimated materials cost. Do it yourself, or let
              Jack do it for you. Photos are free stock images for inspiration (credits on each idea page), not photos of
              completed jobs.
            </p>
          </div>
          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {campaign.ideas.map((idea) => (
              <li
                key={idea.slug}
                id={idea.slug}
                className="flex scroll-mt-20 flex-col overflow-hidden rounded-[var(--radius-card)] border-2 border-paper/20 bg-night-2"
              >
                <Link href={`/christmas/ideas/${idea.slug}`} className="group relative block">
                  <Image
                    src={idea.photo?.src ?? idea.image}
                    width={idea.photo?.width ?? 1200}
                    height={idea.photo?.height ?? 800}
                    alt={idea.photo?.alt ?? idea.alt}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="aspect-[3/2] h-auto w-full object-cover transition-opacity group-hover:opacity-90"
                  />
                  {idea.photo && (
                    <span className="absolute right-2 bottom-2 rounded bg-night/80 px-2 py-0.5 text-xs text-paper/90">
                      Stock photo
                    </span>
                  )}
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-sm font-bold uppercase tracking-wide" style={{ color: "#FF8A95" }}>
                    Day {idea.day} of 12
                  </p>
                  <h3 className="mt-1 font-heading text-xl">
                    <Link href={`/christmas/ideas/${idea.slug}`} className="hover:underline">
                      {idea.title}
                    </Link>
                  </h3>
                  <p className="mt-1 flex-1 text-paper/85">{idea.story.scene}</p>
                  {costSheet(idea.shopping).short && (
                    <p className="mt-3 text-sm font-semibold text-paper/80">
                      Store materials: about <span className="text-brand">{costSheet(idea.shopping).short}</span>
                    </p>
                  )}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Button asChild size="sm">
                      <Link href={lookHref(idea.slug)}>
                        Get This Look
                        <span className="sr-only">: {idea.title}</span>
                      </Link>
                    </Button>
                    <Button asChild size="sm" variant="outline">
                      <Link href={`/christmas/ideas/${idea.slug}`}>
                        See how
                        <span className="sr-only"> to do {idea.title.toLowerCase()}</span>
                      </Link>
                    </Button>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Estimate form */}
      <section id="estimate" aria-labelledby="estimate-heading" className="scroll-mt-20 mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <p className="font-heading text-sm uppercase tracking-wide">Free estimate · No fixed prices, no pressure</p>
        <h2 id="estimate-heading" className="mt-1 font-heading text-3xl sm:text-5xl">
          Get My Free Christmas Estimate
        </h2>
        <p className="mt-2 text-lg">Send us a picture of your home for a personalized quote. Jack will call you back.</p>
        <div className="mt-6 rounded-[var(--radius-card)] border-2 border-ink p-5 sm:p-8">
          <Suspense fallback={<ChristmasEstimateForm deliveryConfigured={isLeadDeliveryConfigured()} />}>
            <EstimateFormWithParams deliveryConfigured={isLeadDeliveryConfigured()} />
          </Suspense>
        </div>
      </section>

      {/* Areas */}
      <section aria-labelledby="areas-heading" className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <div className="rounded-[var(--radius-card)] bg-cream p-6 sm:p-8">
          <h2 id="areas-heading" className="flex items-center gap-2 font-heading text-2xl sm:text-3xl">
            <MapPin aria-hidden className="size-7" /> Christmas decorating near you
          </h2>
          <p className="mt-2">Jack is booking holiday decorating in:</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {campaign.areas.map((a) => (
              <li key={a} className="rounded-full border-2 border-ink bg-paper px-3 py-1 font-bold">
                {a}, FL
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted">Nearby but not listed? Call to check — we&rsquo;ll tell you honestly.</p>
          <CallButton showNumber className="mt-4 w-full sm:w-auto" />
        </div>
      </section>

      <ContactCTA eyebrow="Questions about Christmas decorating?" showOnline={false} />
    </>
  );
}
