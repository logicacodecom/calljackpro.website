"use server";

import { headers } from "next/headers";
import { christmasCampaign } from "@/config/campaigns/christmas";
import { business } from "@/config/business";
import { deliverLead, isLeadDeliveryConfigured, type LeadAttachment, type ServiceLead } from "@/lib/lead-delivery";
import { rateLimit } from "@/lib/rate-limit";
import {
  PHOTO_LIMITS,
  decorationsOptions,
  readChristmasEstimate,
  serviceTitle,
  validateChristmasEstimate,
  type ChristmasEstimateState,
} from "@/lib/christmas-estimate";

const MIN_FILL_MS = 2500;

/** Identify the image type from its first bytes (don't trust the browser's label). */
function sniffImage(b: Buffer): { type: string; ext: string } | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { type: "image/jpeg", ext: "jpg" };
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return { type: "image/png", ext: "png" };
  if (b.subarray(0, 4).toString("latin1") === "RIFF" && b.subarray(8, 12).toString("latin1") === "WEBP") return { type: "image/webp", ext: "webp" };
  if (b.subarray(4, 8).toString("latin1") === "ftyp" && /^(heic|heix|hevc|heim|heis|mif1|msf1|heif)$/.test(b.subarray(8, 12).toString("latin1")))
    return { type: "image/heic", ext: "heic" };
  return null;
}

const clean = (s: string) => s.replace(/[^\w.\- ]+/g, "").slice(0, 60) || "value";

export async function submitChristmasEstimate(
  _prev: ChristmasEstimateState,
  form: FormData,
): Promise<ChristmasEstimateState> {
  // --- Spam protection (same as the main service request form) ------------
  const honeypot = String(form.get("cjp_hp_note") ?? "");
  const elapsedMs = Number(form.get("elapsedMs") ?? 0);
  if (honeypot || !Number.isFinite(elapsedMs) || elapsedMs < MIN_FILL_MS) {
    console.warn(`[christmas-estimate] blocked as spam: ${honeypot ? "honeypot filled" : `too fast (${elapsedMs}ms)`}`);
    return { status: "error", message: "We couldn't send your request. Please call us instead." };
  }
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (!rateLimit(`xmas:${ip}`)) {
    return { status: "error", message: "Too many requests from this connection. Please call or text us instead." };
  }

  // --- Validation ----------------------------------------------------------
  const v = readChristmasEstimate(form);
  const fieldErrors = validateChristmasEstimate(v);

  const files = form.getAll("photos").filter((f): f is File => typeof f === "object" && "arrayBuffer" in f && f.size > 0);
  const attachments: LeadAttachment[] = [];
  if (files.length > PHOTO_LIMITS.maxFiles) fieldErrors.photos = `Please attach up to ${PHOTO_LIMITS.maxFiles} photos.`;
  else {
    let total = 0;
    for (const [i, f] of files.entries()) {
      total += f.size;
      if (f.size > PHOTO_LIMITS.maxFileBytes || total > PHOTO_LIMITS.maxTotalBytes) {
        fieldErrors.photos = "Those photos are too large to send here. Please text them to us instead.";
        break;
      }
      const buf = Buffer.from(await f.arrayBuffer());
      const kind = sniffImage(buf);
      if (!kind) {
        fieldErrors.photos = "Photos must be JPG, PNG, WebP or HEIC images.";
        break;
      }
      attachments.push({ filename: `home-photo-${i + 1}.${kind.ext}`, contentType: kind.type, content: buf });
    }
  }
  if (Object.keys(fieldErrors).length > 0) return { status: "invalid", fieldErrors };

  // --- Delivery (existing lead workflow) ------------------------------------
  if (!isLeadDeliveryConfigured()) return { status: "not_configured" };

  const services = v.services.map(serviceTitle);
  const look = christmasCampaign.ideas.find((i) => i.slug === String(form.get("look") ?? ""));
  const utm = ["utm_source", "utm_medium", "utm_campaign", "utm_content"]
    .map((k) => [k, clean(String(form.get(k) ?? ""))] as const)
    .filter(([, val]) => val && val !== "value")
    .map(([k, val]) => `${k.replace("utm_", "")}=${val}`)
    .join(", ");
  const dateLabel = v.preferredDate
    ? new Date(`${v.preferredDate}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })
    : "Flexible";

  const lead: ServiceLead = {
    name: v.name,
    phone: v.phone,
    service: "other",
    location: `ZIP ${v.zip}`,
    description: v.notes,
    descriptionLabel: "Notes",
    preferredTime: dateLabel,
    serviceLabel: "Christmas estimate",
    emergency: false,
    submittedAt: new Date().toISOString(),
    source: `${business.siteUrl}${christmasCampaign.path}`,
    extraRows: [
      ["Christmas services", services.join("; ")],
      ["Has decorations?", decorationsOptions.find((o) => o.value === v.decorations)?.label ?? v.decorations],
      ...(look ? ([["Inspired by", `Day ${look.day}: ${look.title}`]] as [string, string][]) : []),
      ["Campaign", christmasCampaign.title + (utm ? ` (${utm})` : "")],
    ],
  };

  const { delivered } = await deliverLead(lead, attachments);
  if (delivered.length === 0) {
    return { status: "error", message: "Something went wrong sending your request. Please call or text us so we can help." };
  }
  return { status: "success", name: v.name.split(" ")[0], services };
}
