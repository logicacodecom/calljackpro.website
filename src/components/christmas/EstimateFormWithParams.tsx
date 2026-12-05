"use client";

import { useSearchParams } from "next/navigation";
import { christmasCampaign, type ChristmasServiceId } from "@/config/campaigns/christmas";
import { ChristmasEstimateForm } from "./ChristmasEstimateForm";

const ids = christmasCampaign.services.map((s) => s.id) as string[];

/** Reads ?look=<idea-slug> or ?service=<id> (from "Get This Look" links) and preselects services. */
export function EstimateFormWithParams({ deliveryConfigured }: { deliveryConfigured: boolean }) {
  const params = useSearchParams();
  const look = christmasCampaign.ideas.find((i) => i.slug === params.get("look"));
  const services = (look?.services ?? params.getAll("service").filter((s) => ids.includes(s))) as ChristmasServiceId[];
  return (
    <ChristmasEstimateForm
      key={look?.slug ?? services.join(",") ?? "form"}
      deliveryConfigured={deliveryConfigured}
      preselect={services}
      look={look?.slug ?? ""}
    />
  );
}
