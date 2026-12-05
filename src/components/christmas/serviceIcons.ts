import { CandyCane, DoorOpen, House, PackageCheck, Sparkles, TreePalm, TreePine, type LucideIcon } from "lucide-react";
import type { ChristmasServiceId } from "@/config/campaigns/christmas";

export const serviceIcons: Record<ChristmasServiceId, LucideIcon> = {
  roofline: House,
  palms: TreePalm,
  porch: DoorOpen,
  yard: CandyCane,
  lanai: Sparkles,
  indoor: TreePine,
  removal: PackageCheck,
};

/** Estimate link that preselects services in the Christmas estimate form. */
export const lookHref = (slug: string) => `/christmas?look=${slug}#estimate`;
export const serviceHref = (id: ChristmasServiceId) => `/christmas?service=${id}#estimate`;
