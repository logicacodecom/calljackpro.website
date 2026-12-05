import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, PiggyBank, ShieldCheck } from "lucide-react";
import { christmasCampaign as campaign } from "@/config/campaigns/christmas";
import { business } from "@/config/business";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd } from "@/lib/structured-data";
import { Button } from "@/components/ui/button";
import { CallButton } from "@/components/PrimaryCTA";
import { BulbString } from "@/components/christmas/BulbString";
import { ShareIdea } from "@/components/christmas/ShareIdea";
import { CostSheet } from "@/components/christmas/CostSheet";
import { costSheet } from "@/lib/shopping";
import { products } from "@/config/campaigns/christmas";
import { lookHref } from "@/components/christmas/serviceIcons";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return campaign.ideas.map((i) => ({ slug: i.slug }));
}

const find = (slug: string) => campaign.ideas.find((i) => i.slug === slug);
const pathFor = (slug: string) => `/christmas/ideas/${slug}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const idea = find((await params).slug);
  if (!idea) return {};
  const title = `${idea.title} — Christmas Decorating Idea #${idea.day}`;
  const base = pageMetadata({
    title,
    description: `${idea.summary} Step-by-step tips, materials, budget ideas and safety notes for Florida homes.`,
    path: pathFor(idea.slug),
  });
  const image = {
    url: `/images/christmas/og/${idea.slug}.jpg`,
    width: 1200,
    height: 630,
    alt: idea.alt,
  };
  return {
    ...base,
    openGraph: { ...base.openGraph, type: "article", images: [image] },
    twitter: { ...base.twitter, images: [image.url] },
  };
}

const red = "#D62839";

function ChapterLabel({ n }: { n: number }) {
  return (
    <p className="text-sm font-bold uppercase tracking-wide" style={{ color: red }}>
      Chapter {n}
    </p>
  );
}

function Chapter({ n, title, id, children }: { n: number; title: string; id: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id}>
      <ChapterLabel n={n} />
      <h2 id={id} className="mt-1 font-heading text-3xl sm:text-4xl">
        {title}
      </h2>
      <div className="mt-3 text-lg sm:text-xl">{children}</div>
    </section>
  );
}

export default async function IdeaPage({ params }: Props) {
  const idea = find((await params).slug);
  if (!idea) notFound();
  const i = campaign.ideas.indexOf(idea);
  const prev = campaign.ideas[i - 1];
  const next = campaign.ideas[i + 1];
  const url = `${business.siteUrl}${pathFor(idea.slug)}`;
  const sheet = costSheet(idea.shopping);

  const lists = [
    { title: "Save money", icon: PiggyBank, items: idea.budget },
    { title: "Stay safe", icon: ShieldCheck, items: idea.safety },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: idea.title,
          description: idea.summary,
          image: `${business.siteUrl}${idea.image}`,
          url,
          supply: idea.shopping.map((i) => ({
            "@type": "HowToSupply",
            name: products[i.product].name,
            requiredQuantity: i.qty,
          })),
          ...(sheet.total && {
            estimatedCost: {
              "@type": "MonetaryAmount",
              currency: "USD",
              minValue: sheet.total[0].toFixed(2),
              maxValue: sheet.total[1].toFixed(2),
            },
          }),
          step: idea.steps.map((text, n) => ({
            "@type": "HowToStep",
            position: n + 1,
            text,
          })),
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Christmas", path: campaign.path },
          { name: campaign.seo.ideasTitle, path: `${campaign.path}#ideas` },
          { name: idea.title, path: pathFor(idea.slug) },
        ])}
      />

      <article>
        <header className="relative bg-night text-paper">
          <BulbString className="absolute inset-x-0 top-0" count={30} />
          <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 pt-10 pb-8 sm:px-6 md:grid-cols-[1fr_1.15fr] md:pt-14 lg:px-8">
            <div className="min-w-0">
              <nav aria-label="Breadcrumb" className="text-sm text-paper/75">
                <Link href={`${campaign.path}#ideas`} className="inline-flex min-h-11 items-center gap-1 font-bold underline">
                  <ArrowLeft aria-hidden className="size-4" /> {campaign.seo.ideasTitle}
                </Link>
              </nav>
              <p
                className="mt-2 inline-block rounded-full px-3 py-1 text-sm font-bold uppercase tracking-wide"
                style={{ background: red }}
              >
                Day {idea.day} of 12
              </p>
              <h1 className="mt-3 font-heading text-[2.3rem] leading-[1.02] sm:text-5xl lg:text-6xl">{idea.title}</h1>
              <p className="mt-4 text-lg text-paper/90 sm:text-xl">{idea.summary}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="w-full sm:w-auto">
                  <Link href={lookHref(idea.slug)}>
                    Get This Look
                    <ArrowRight aria-hidden />
                  </Link>
                </Button>
                <CallButton showNumber size="lg" className="w-full border-paper sm:w-auto" />
              </div>
              <p className="mt-3 text-sm text-paper/75">{campaign.seo.ideasTagline} Free estimate — no fixed prices.</p>
            </div>
            <figure className="min-w-0">
              <Image
                src={idea.image}
                width={1200}
                height={800}
                alt={idea.alt}
                priority
                sizes="(min-width: 768px) 55vw, 100vw"
                className="h-auto w-full rounded-[var(--radius-card)] border-2 border-paper/20"
              />
              <figcaption className="mt-1.5 text-xs text-paper/60">
                Inspirational illustration — not a photo of a completed job.
              </figcaption>
            </figure>
          </div>
        </header>

        {/* The idea as a short story: scene → plan → shopping → steps → result */}
        <div className="mx-auto max-w-4xl space-y-10 px-4 py-10 sm:px-6">
          <Chapter n={1} title="The scene" id="scene">
            <p>{idea.story.scene}</p>
            {idea.photo && (
              <figure className="mt-5">
                <Image
                  src={idea.photo.src}
                  width={idea.photo.width}
                  height={idea.photo.height}
                  alt={idea.photo.alt}
                  sizes="(min-width: 896px) 832px, 100vw"
                  className="h-auto w-full rounded-[var(--radius-card)] border-2 border-ink"
                />
                <figcaption className="mt-1.5 text-sm text-muted">
                  Stock photo by{" "}
                  <a href={idea.photo.creditUrl} target="_blank" rel="noopener noreferrer" className="underline">
                    {idea.photo.credit}
                  </a>{" "}
                  on {idea.photo.source} — inspiration only, not a Call Jack Pro job.
                </figcaption>
              </figure>
            )}
          </Chapter>

          <Chapter n={2} title="The plan" id="plan">
            <p>{idea.story.plan}</p>
          </Chapter>

          <div>
            <ChapterLabel n={3} />
            <div className="mt-2">
              <CostSheet items={idea.shopping} headingId="cost-sheet" />
            </div>
          </div>

          <Chapter n={4} title="Step by step" id="steps">
            <ol className="list-decimal space-y-2 pl-6">
              {idea.steps.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
          </Chapter>

          <div className="grid gap-5 md:grid-cols-2">
            {lists.map(({ title, icon: Icon, items }) => (
              <section
                key={title}
                aria-labelledby={`h-${title}`}
                className="rounded-[var(--radius-card)] border-2 border-ink p-5 sm:p-6"
              >
                <h2 id={`h-${title}`} className="flex items-center gap-2 font-heading text-2xl">
                  <Icon aria-hidden className="size-6" /> {title}
                </h2>
                <ul className="mt-3 list-disc space-y-2 pl-6 text-lg">
                  {items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <Chapter n={5} title="The result" id="result">
            <p>{idea.story.result}</p>
          </Chapter>
        </div>

        <section aria-labelledby="look-cta" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 rounded-[var(--radius-card)] border-2 border-ink bg-brand p-6 sm:p-8 md:grid-cols-[1.4fr_1fr] md:items-center">
            <div>
              <h2 id="look-cta" className="font-heading text-3xl sm:text-4xl">
                Want this look without the ladder?
              </h2>
              <p className="mt-2 text-lg font-semibold">
                You provide the decorations, Jack does the work. Free estimate — send us a picture of your home for a personalized
                quote.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Button asChild variant="dark" size="lg">
                <Link href={lookHref(idea.slug)}>
                  Get This Look
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
              <Button asChild variant="outline" size="md">
                <a href={`sms:${business.phone.e164}`}>Text a photo to {business.phone.display}</a>
              </Button>
            </div>
          </div>
          <div className="mt-8">
            <h2 className="font-heading text-xl">Share this idea</h2>
            <div className="mt-2">
              <ShareIdea
                url={url}
                title={`${idea.title} — ${campaign.seo.ideasTitle}`}
                image={`${business.siteUrl}${idea.image}`}
              />
            </div>
          </div>
        </section>

        <nav
          aria-label="More decorating ideas"
          className="mx-auto grid max-w-7xl gap-3 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:px-8"
        >
          {prev ? (
            <Link href={pathFor(prev.slug)} className="rounded-[var(--radius-card)] border-2 border-ink p-4 hover:bg-cream">
              <span className="flex items-center gap-1 text-sm font-bold uppercase">
                <ArrowLeft aria-hidden className="size-4" /> Day {prev.day}
              </span>
              <span className="mt-1 block font-heading text-lg">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              href={pathFor(next.slug)}
              className="rounded-[var(--radius-card)] border-2 border-ink p-4 text-right hover:bg-cream"
            >
              <span className="flex items-center justify-end gap-1 text-sm font-bold uppercase">
                Day {next.day} <ArrowRight aria-hidden className="size-4" />
              </span>
              <span className="mt-1 block font-heading text-lg">{next.title}</span>
            </Link>
          )}
        </nav>
      </article>
    </>
  );
}
