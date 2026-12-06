import Link from "next/link";
import { ArrowRight, Camera, Check, Heart, House, PartyPopper, Sparkles, Trees, Undo2, X } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { getService } from "@/config/services";
import { business } from "@/config/business";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceDetail } from "@/components/sections/ServiceDetail";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { CallButton, HelpButton } from "@/components/PrimaryCTA";
import { Highlight } from "@/components/Highlight";
import { Button } from "@/components/ui/button";
import { JsonLd, breadcrumbJsonLd, serviceJsonLd } from "@/lib/structured-data";
import heroImage from "../../../../public/images/christmas/backyard-lanai-lighting.webp";

const path = "/services/lighting-and-decor";

export const metadata = pageMetadata({
  title: "Lighting & Décor Installation — Holiday, Event & Patio Lighting",
  description:
    "Decorative lighting and décor installation from Call Jack Pro: Christmas and holiday lights, patio and landscape string lights, wedding, event and party lighting — installed and taken down. Free estimates.",
  path,
});

const service = getService("lighting-decor");

const occasions = [
  {
    icon: Sparkles,
    title: "Christmas & holidays",
    text: "Rooflines, palm trees, porches, windows and indoor décor — plus takedown in January.",
    link: { href: "/christmas", label: "Christmas decorating ideas" },
  },
  {
    icon: Heart,
    title: "Weddings & events",
    text: "String lights, draped bistro lights and décor for backyard weddings, receptions and gatherings.",
  },
  {
    icon: PartyPopper,
    title: "Parties & special occasions",
    text: "Birthdays, graduations, anniversaries and game days — set up before, taken down after.",
  },
  {
    icon: Trees,
    title: "Patio, lanai & landscape",
    text: "Bistro lights over the patio, lit trees and shrubs, and pathway accents to enjoy year-round.",
  },
  {
    icon: House,
    title: "Permanent decorative lighting",
    text: "Plug-in permanent eave lighting kits that stay up all year and change colors for every season.",
  },
  {
    icon: Undo2,
    title: "Removal & storage",
    text: "Careful takedown, coiled and labeled lights, and packed boxes ready for next time.",
  },
];

const steps = [
  { title: "Show us the space", text: `Text a photo to ${business.phone.display} or describe what you have in mind.` },
  { title: "Get a free estimate", text: "Jack quotes the job based on your home or venue — no fixed price list, no surprises." },
  {
    title: "Jack does the work",
    text: "Lights hung neatly with clips and hooks, tested, and set on a timer. Removal when you're ready.",
  },
];

const weDo = [
  "Plug-in, outdoor-rated decorative lighting and décor",
  "Existing outdoor outlets, outdoor-rated cords and timers",
  "Gutter and shingle clips — no nails or staples in your roof",
  "Customer-supplied decorations, or help choosing what to buy",
];

const weDont = [
  "New outlets, circuits or wiring",
  "Hardwired fixtures that need a permit",
  "Work that requires a licensed electrician — we'll tell you if a job needs one",
];

export default function LightingDecorPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd(service, path)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Services", path: "/services" },
          { name: "Lighting & Décor Installation", path },
        ])}
      />
      <PageHero
        eyebrow="Lighting & Décor Installation"
        title={
          <>
            Lights &amp; décor, <Highlight>done right.</Highlight>
          </>
        }
        lead={
          <p>
            Holiday lights, patio string lights, wedding and party décor — hung neatly, safely, and taken down when you&rsquo;re
            done. <strong>Free estimates.</strong>
          </p>
        }
        actions={
          <>
            <HelpButton label="Request a Free Estimate" />
            <CallButton />
          </>
        }
        image={heroImage}
        imageAlt="Illustration of a backyard lanai and pool glowing with warm string lights at dusk"
      />

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <ServiceDetail service={service} moreLink={{ href: "/christmas", label: "Christmas lights & ideas" }} />
      </div>

      <section aria-labelledby="occasions-heading" className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <SectionHeading
          id="occasions-heading"
          title="Every Season, Every Occasion"
          subtitle="Decorative lighting isn't just for December."
        />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {occasions.map(({ icon: Icon, title, text, link }) => (
            <li key={title} className="flex flex-col rounded-[var(--radius-card)] border-2 border-ink/80 bg-paper p-5">
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-brand">
                <Icon aria-hidden className="size-6" />
              </span>
              <h3 className="mt-3 font-heading text-xl">{title}</h3>
              <p className="mt-1 flex-1">{text}</p>
              {link && (
                <Link
                  href={link.href}
                  className="mt-3 inline-flex min-h-11 items-center gap-1 font-bold underline decoration-brand decoration-2 underline-offset-4"
                >
                  {link.label}
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="how-heading" className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="rounded-[var(--radius-card)] bg-cream p-6 sm:p-8">
          <h2 id="how-heading" className="font-heading text-3xl sm:text-4xl">
            How it works
          </h2>
          <ol className="mt-5 grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink font-heading text-lg text-brand">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-heading text-xl">{s.title}</h3>
                  <p className="mt-1">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="dark" size="md">
              <a href={`sms:${business.phone.e164}`}>
                <Camera aria-hidden />
                Text a photo to {business.phone.display}
              </a>
            </Button>
            <HelpButton label="Request online" size="md" />
          </div>
        </div>
      </section>

      <section aria-labelledby="scope-heading" className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <h2 id="scope-heading" className="font-heading text-3xl sm:text-4xl">
          Decorative lighting — done safely
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-[var(--radius-card)] border-2 border-ink p-5 sm:p-6">
            <h3 className="font-heading text-xl">What we install</h3>
            <ul className="mt-3 space-y-2">
              {weDo.map((t) => (
                <li key={t} className="flex gap-2">
                  <Check aria-hidden className="mt-0.5 size-5 shrink-0 rounded bg-brand p-0.5" strokeWidth={3.5} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[var(--radius-card)] border-2 border-ink/40 p-5 sm:p-6">
            <h3 className="font-heading text-xl">What we don&rsquo;t do</h3>
            <ul className="mt-3 space-y-2">
              {weDont.map((t) => (
                <li key={t} className="flex gap-2">
                  <X aria-hidden className="mt-0.5 size-5 shrink-0" strokeWidth={3} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ContactCTA eyebrow="Planning lights for a holiday, wedding or party?" />
    </>
  );
}
