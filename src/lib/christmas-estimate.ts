import { christmasCampaign, type ChristmasServiceId } from "@/config/campaigns/christmas";
import { phoneDigits } from "./service-request";

/** Shared (client + server) shape and validation for Christmas estimate requests. */
export type ChristmasEstimateInput = {
  name: string;
  phone: string;
  zip: string;
  services: ChristmasServiceId[];
  decorations: "" | DecorationsAnswer;
  preferredDate: string;
  notes: string;
};

export const decorationsOptions = [
  { value: "have", label: "Yes — I have my decorations" },
  { value: "some", label: "Some — I may need a few more" },
  { value: "help", label: "No — help me choose decorations" },
] as const;
export type DecorationsAnswer = (typeof decorationsOptions)[number]["value"];

export type ChristmasFieldErrors = Partial<Record<keyof ChristmasEstimateInput | "photos", string>>;

export type ChristmasEstimateState =
  | { status: "idle" }
  | { status: "success"; name: string; services: string[] }
  | { status: "invalid"; fieldErrors: ChristmasFieldErrors }
  | { status: "not_configured" }
  | { status: "error"; message: string };

/** Photos: emailed only. Kept small enough for a single serverless request (~4.5 MB). */
export const PHOTO_LIMITS = { maxFiles: 4, maxFileBytes: 2_500_000, maxTotalBytes: 4_000_000 } as const;
export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"] as const;

const serviceIds = christmasCampaign.services.map((s) => s.id) as string[];

export function readChristmasEstimate(form: FormData): ChristmasEstimateInput {
  const s = (k: string) => String(form.get(k) ?? "").trim();
  return {
    name: s("name"),
    phone: s("phone"),
    zip: s("zip"),
    services: form.getAll("services").map(String).filter((v) => serviceIds.includes(v)) as ChristmasServiceId[],
    decorations: s("decorations") as ChristmasEstimateInput["decorations"],
    preferredDate: s("preferredDate"),
    notes: s("notes"),
  };
}

export function validateChristmasEstimate(v: ChristmasEstimateInput): ChristmasFieldErrors {
  const e: ChristmasFieldErrors = {};
  if (v.name.length < 2) e.name = "Please enter your name.";
  else if (v.name.length > 80) e.name = "Please shorten your name.";
  if (!v.phone) e.phone = "Please enter a phone number so Jack can call you with your estimate.";
  else if (phoneDigits(v.phone).length !== 10) e.phone = "Enter a 10-digit phone number, e.g. 813-555-0123.";
  if (!/^\d{5}$/.test(v.zip)) e.zip = "Enter your 5-digit ZIP code.";
  if (v.services.length === 0) e.services = "Choose at least one service.";
  if (!decorationsOptions.some((o) => o.value === v.decorations)) e.decorations = "Let us know if you already have decorations.";
  if (v.preferredDate && !/^\d{4}-\d{2}-\d{2}$/.test(v.preferredDate)) e.preferredDate = "Choose a date from the calendar.";
  if (v.notes.length > 1000) e.notes = "Please keep notes under 1,000 characters.";
  return e;
}

export const serviceTitle = (id: string) => christmasCampaign.services.find((s) => s.id === id)?.title ?? id;
