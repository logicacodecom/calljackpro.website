import { cacheLife } from "next/cache";
import { christmasCampaign as campaign } from "@/config/campaigns/christmas";
import { activePhase } from "@/lib/campaign";

/** "Now booking…" line for the current campaign phase (re-checked every ~15 min). */
export async function CampaignStatus({ className }: { className?: string }) {
  "use cache";
  cacheLife({ stale: 300, revalidate: 900, expire: 3600 });
  const phase = activePhase(campaign.phases, campaign.timeZone);
  return <p className={className}>{phase?.status ?? campaign.offSeasonStatus}</p>;
}
