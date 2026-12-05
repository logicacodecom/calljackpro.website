import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowRight } from "lucide-react";
import { christmasCampaign as campaign } from "@/config/campaigns/christmas";
import { activePhase } from "@/lib/campaign";
import { Button } from "@/components/ui/button";
import { BulbString } from "./BulbString";

/**
 * Seasonal homepage banner, driven by src/config/campaigns/christmas.ts.
 * Re-evaluated on the server every ~15 minutes, so it switches phase and
 * disappears after the campaign ends without a redeploy.
 */
export async function CampaignBanner() {
  "use cache";
  cacheLife({ stale: 300, revalidate: 900, expire: 3600 });

  const phase = activePhase(campaign.phases, campaign.timeZone);
  if (!phase) return null;
  const { banner } = phase;

  return (
    <section aria-labelledby="campaign-banner-heading" className="relative overflow-hidden bg-night text-paper">
      <BulbString className="absolute inset-x-0 top-0" />
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 pt-8 pb-5 sm:px-6 sm:pt-10 md:gap-8 lg:px-8">
        <div className="min-w-0 flex-1">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#D62839] px-3 py-1 font-display text-xs font-bold uppercase tracking-wide text-paper sm:text-sm">
            <span aria-hidden>★</span>
            {banner.eyebrow}
          </p>
          <h2 id="campaign-banner-heading" className="mt-2 font-heading text-[1.7rem] leading-tight sm:text-4xl lg:text-5xl">
            {banner.headline}{" "}
            <span className="inline-block -skew-x-6 rounded-md bg-brand px-2 text-ink">
              <span className="inline-block skew-x-6">{banner.highlight}</span>
            </span>
          </h2>
          <p className="mt-2 max-w-xl text-base text-paper/90 sm:text-lg">{banner.description}</p>
          <Button asChild size="md" className="mt-4 w-full sm:w-auto">
            <Link href={banner.cta.href}>
              {banner.cta.label}
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
        <Image
          src={campaign.hero.jackImage.src}
          width={campaign.hero.jackImage.width}
          height={campaign.hero.jackImage.height}
          alt=""
          priority
          sizes="(min-width: 768px) 260px, 0px"
          className="hidden h-auto w-44 shrink-0 self-end md:block lg:w-60"
        />
      </div>
      <div
        aria-hidden
        className="h-1.5 bg-[repeating-linear-gradient(90deg,#D62839_0_24px,#fff_24px_48px,#2E8B3E_48px_72px,#fff_72px_96px)]"
      />
    </section>
  );
}
