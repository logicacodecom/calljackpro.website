"use client";

import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { Camera, CircleAlert, CircleCheck, LoaderCircle, Phone, Send, TriangleAlert, X } from "lucide-react";
import { submitChristmasEstimate } from "@/app/actions/christmas-estimate";
import { christmasCampaign, type ChristmasServiceId } from "@/config/campaigns/christmas";
import { business } from "@/config/business";
import {
  PHOTO_LIMITS,
  decorationsOptions,
  validateChristmasEstimate,
  type ChristmasEstimateInput,
  type ChristmasEstimateState,
  type ChristmasFieldErrors,
} from "@/lib/christmas-estimate";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/components/Analytics";
import { cn } from "@/lib/utils";

const inputClass =
  "mt-1.5 block w-full min-h-12 rounded-xl border-2 border-ink/70 bg-paper px-3.5 py-2.5 text-base text-ink placeholder:text-ink/45 focus:border-ink aria-[invalid=true]:border-ink aria-[invalid=true]:bg-cream";

const order: (keyof ChristmasFieldErrors)[] = [
  "name",
  "phone",
  "zip",
  "services",
  "decorations",
  "preferredDate",
  "photos",
  "notes",
];

function ErrorText({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm font-bold text-ink">
      <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
      {error}
    </p>
  );
}

type Photo = { file: File; url: string };

/** Resize to max 1600px JPEG in the browser (smaller upload, strips EXIF/GPS). Falls back to the original. */
async function preparePhoto(file: File): Promise<File> {
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, "image/jpeg", 0.82));
    if (!blob) return file;
    return new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", {
      type: "image/jpeg",
    });
  } catch {
    return file; // e.g. HEIC in browsers that can't decode it
  }
}

export function ChristmasEstimateForm({
  deliveryConfigured,
  preselect = [],
  look = "",
}: {
  deliveryConfigured: boolean;
  preselect?: ChristmasServiceId[];
  look?: string;
}) {
  const [state, formAction, pending] = useActionState<ChristmasEstimateState, FormData>(submitChristmasEstimate, {
    status: "idle",
  });
  const [values, setValues] = useState<ChristmasEstimateInput>({
    name: "",
    phone: "",
    zip: "",
    services: preselect,
    decorations: "",
    preferredDate: "",
    notes: "",
  });
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [photoError, setPhotoError] = useState("");
  const [processing, setProcessing] = useState(false);
  const [clientErrors, setClientErrors] = useState<ChristmasFieldErrors>({});
  const [touched, setTouched] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const startedAt = useRef(0);

  useEffect(() => {
    if (state.status === "success")
      trackEvent("generate_lead", {
        form: "christmas_estimate",
        campaign: christmasCampaign.id,
      });
  }, [state.status]);

  const serverErrors: ChristmasFieldErrors = state.status === "invalid" ? state.fieldErrors : {};
  const errors: ChristmasFieldErrors = {
    ...(touched ? clientErrors : serverErrors),
  };
  if (serverErrors.photos) errors.photos = serverErrors.photos;
  if (photoError) errors.photos = photoError;

  // Spam time-trap: measured from when the form appears.
  useEffect(() => {
    if (!startedAt.current) startedAt.current = Date.now();
  }, []);

  const set = <K extends keyof ChristmasEstimateInput>(key: K, value: ChristmasEstimateInput[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (touched) setClientErrors(validateChristmasEstimate(next));
  };
  const toggleService = (id: ChristmasServiceId) =>
    set("services", values.services.includes(id) ? values.services.filter((s) => s !== id) : [...values.services, id]);

  async function addPhotos(list: File[]) {
    if (!list.length) return;
    setPhotoError("");
    const room = PHOTO_LIMITS.maxFiles - photos.length;
    if (list.length > room) setPhotoError(`You can attach up to ${PHOTO_LIMITS.maxFiles} photos.`);
    setProcessing(true);
    const prepared: Photo[] = [];
    for (const f of list.slice(0, Math.max(0, room))) {
      if (!f.type.startsWith("image/") && !/\.(heic|heif)$/i.test(f.name)) {
        setPhotoError("Please choose photos (JPG, PNG, WebP or HEIC).");
        continue;
      }
      const p = await preparePhoto(f);
      if (p.size > PHOTO_LIMITS.maxFileBytes) {
        setPhotoError("One photo is too large to send here — please text it to us instead.");
        continue;
      }
      prepared.push({ file: p, url: URL.createObjectURL(p) });
    }
    const next = [...photos, ...prepared];
    if (next.reduce((n, p) => n + p.file.size, 0) > PHOTO_LIMITS.maxTotalBytes) {
      setPhotoError("Those photos are too large together — send fewer here and text the rest.");
      prepared.forEach((p) => URL.revokeObjectURL(p.url));
    } else setPhotos(next);
    setProcessing(false);
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validateChristmasEstimate(values);
    setTouched(true);
    setClientErrors(found);
    const first = order.find((k) => found[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }
    const data = new FormData(e.currentTarget);
    data.delete("photos");
    photos.forEach((p) => data.append("photos", p.file, p.file.name));
    data.set("elapsedMs", String(startedAt.current ? Date.now() - startedAt.current : 0));
    try {
      const utm = JSON.parse(sessionStorage.getItem("cjp_utm") ?? "{}") as Record<string, string>;
      new URLSearchParams(window.location.search).forEach((val, k) => {
        if (k.startsWith("utm_")) utm[k] = val;
      });
      Object.entries(utm).forEach(([k, val]) => data.set(k, String(val).slice(0, 100)));
    } catch {}
    startTransition(() => formAction(data));
  }

  const smsHref = `sms:${business.phone.e164}`;

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-[var(--radius-card)] border-2 border-ink bg-cream p-6 sm:p-8">
        <CircleCheck aria-hidden className="size-10 text-[#2E8B3E]" />
        <h3 className="mt-2 font-heading text-2xl sm:text-3xl">Thanks, {state.name} — your estimate request is in!</h3>
        <p className="mt-2 text-lg">
          Jack will call you to talk through your free estimate for: <strong>{state.services.join(", ")}</strong>.
        </p>
        <p className="mt-2">Have more photos or questions? Call or text {business.phone.display} any time.</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <a href={business.phone.href}>
              <Phone aria-hidden fill="currentColor" strokeWidth={1.5} />
              Call {business.phone.display}
            </a>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5">
      {!deliveryConfigured && (
        <div role="note" className="flex gap-3 rounded-xl border-2 border-dashed border-ink bg-mist p-4 text-sm">
          <TriangleAlert aria-hidden className="size-5 shrink-0" />
          <p>
            <strong>Online requests are not connected yet.</strong> Please call or text{" "}
            <a href={business.phone.href} className="font-bold underline">
              {business.phone.display}
            </a>
            .
          </p>
        </div>
      )}
      <p className="text-sm text-muted">Fields marked * are required. Takes about a minute.</p>

      {/* Spam protection: honeypot + fill time (same as the main form) */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="xmas-hp">Leave this field empty</label>
        <input id="xmas-hp" name="cjp_hp_note" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="look" value={look} />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="xmas-name" className="block font-bold">
            Name<span aria-hidden> *</span>
          </label>
          <input
            id="xmas-name"
            data-field="name"
            name="name"
            autoComplete="name"
            maxLength={80}
            className={inputClass}
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            aria-required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          <ErrorText id="name" error={errors.name} />
        </div>
        <div>
          <label htmlFor="xmas-phone" className="block font-bold">
            Phone number<span aria-hidden> *</span>
          </label>
          <input
            id="xmas-phone"
            data-field="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="813-555-0123"
            className={inputClass}
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            aria-required
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          <ErrorText id="phone" error={errors.phone} />
        </div>
        <div>
          <label htmlFor="xmas-zip" className="block font-bold">
            ZIP code<span aria-hidden> *</span>
          </label>
          <input
            id="xmas-zip"
            data-field="zip"
            name="zip"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={5}
            placeholder="33511"
            className={inputClass}
            value={values.zip}
            onChange={(e) => set("zip", e.target.value.replace(/\D/g, ""))}
            aria-required
            aria-invalid={Boolean(errors.zip)}
            aria-describedby={errors.zip ? "zip-error" : undefined}
          />
          <ErrorText id="zip" error={errors.zip} />
        </div>
        <div>
          <label htmlFor="xmas-date" className="block font-bold">
            Preferred date <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="xmas-date"
            data-field="preferredDate"
            name="preferredDate"
            type="date"
            className={inputClass}
            value={values.preferredDate}
            onChange={(e) => set("preferredDate", e.target.value)}
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby={errors.preferredDate ? "preferredDate-error" : undefined}
          />
          <ErrorText id="preferredDate" error={errors.preferredDate} />
        </div>
      </div>

      <fieldset aria-describedby={errors.services ? "services-error" : undefined}>
        <legend className="font-bold">
          Which Christmas services do you need?<span aria-hidden> *</span>
        </legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {christmasCampaign.services.map((s, i) => {
            const checked = values.services.includes(s.id);
            return (
              <label
                key={s.id}
                className={cn(
                  "flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border-2 px-3 py-2 font-semibold transition-colors",
                  checked ? "border-ink bg-cream" : "border-ink/30 bg-paper hover:border-ink",
                )}
              >
                <input
                  type="checkbox"
                  name="services"
                  value={s.id}
                  data-field={i === 0 ? "services" : undefined}
                  checked={checked}
                  onChange={() => toggleService(s.id)}
                  className="size-5 shrink-0 accent-[#2E8B3E]"
                />
                {s.title}
              </label>
            );
          })}
        </div>
        <ErrorText id="services" error={errors.services} />
      </fieldset>

      <fieldset aria-describedby={errors.decorations ? "decorations-error" : undefined}>
        <legend className="font-bold">
          Do you already have decorations?<span aria-hidden> *</span>
        </legend>
        <div className="mt-2 grid gap-2">
          {decorationsOptions.map((o, i) => (
            <label
              key={o.value}
              className={cn(
                "flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border-2 px-3 py-2 font-semibold",
                values.decorations === o.value ? "border-ink bg-cream" : "border-ink/30 hover:border-ink",
              )}
            >
              <input
                type="radio"
                name="decorations"
                value={o.value}
                data-field={i === 0 ? "decorations" : undefined}
                checked={values.decorations === o.value}
                onChange={() => set("decorations", o.value)}
                className="size-5 shrink-0 accent-[#2E8B3E]"
              />
              {o.label}
            </label>
          ))}
        </div>
        <ErrorText id="decorations" error={errors.decorations} />
      </fieldset>

      <div>
        <p className="font-bold">
          Photos of your home <span className="font-normal text-muted">(optional)</span>
        </p>
        <p className="text-sm text-muted" id="photos-hint">
          A photo of the front of your home helps Jack give an accurate quote. Up to {PHOTO_LIMITS.maxFiles} photos. They&rsquo;re
          only emailed to Jack for your estimate — never published or stored on this website. Prefer to{" "}
          <a href={smsHref} className="font-bold text-ink underline">
            text them
          </a>{" "}
          or{" "}
          <a href={`mailto:${business.email}?subject=Christmas%20estimate%20photos`} className="font-bold text-ink underline">
            email them
          </a>
          ? That works too.
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          {photos.map((p, i) => (
            <div key={p.url} className="relative size-20 overflow-hidden rounded-xl border-2 border-ink">
              {/* eslint-disable-next-line @next/next/no-img-element -- local preview of a user-selected file */}
              <img src={p.url} alt={`Selected photo ${i + 1}`} className="size-full object-cover" />
              <button
                type="button"
                onClick={() => {
                  URL.revokeObjectURL(p.url);
                  setPhotos(photos.filter((x) => x !== p));
                  setPhotoError("");
                }}
                className="absolute top-0.5 right-0.5 inline-flex size-7 items-center justify-center rounded-full bg-ink text-paper"
              >
                <X aria-hidden className="size-4" />
                <span className="sr-only">Remove photo {i + 1}</span>
              </button>
            </div>
          ))}
          {photos.length < PHOTO_LIMITS.maxFiles && (
            <label className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border-2 border-dashed border-ink px-4 font-bold hover:bg-cream focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-ink">
              {processing ? (
                <LoaderCircle aria-hidden className="size-5 animate-spin" />
              ) : (
                <Camera aria-hidden className="size-5" />
              )}
              {processing ? "Preparing…" : photos.length ? "Add another photo" : "Add photos"}
              <input
                type="file"
                name="photos"
                data-field="photos"
                accept="image/*,.heic,.heif"
                multiple
                className="sr-only"
                aria-describedby={`photos-hint${errors.photos ? " photos-error" : ""}`}
                onChange={(e) => {
                  const files = Array.from(e.target.files ?? []);
                  e.target.value = "";
                  void addPhotos(files);
                }}
              />
            </label>
          )}
        </div>
        <ErrorText id="photos" error={errors.photos} />
      </div>

      <div>
        <label htmlFor="xmas-notes" className="block font-bold">
          Anything else? <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea
          id="xmas-notes"
          data-field="notes"
          name="notes"
          rows={3}
          maxLength={1000}
          placeholder="e.g. Warm-white lights on the front roofline and the two palms by the driveway."
          className={cn(inputClass, "min-h-24 resize-y")}
          value={values.notes}
          onChange={(e) => set("notes", e.target.value)}
          aria-invalid={Boolean(errors.notes)}
          aria-describedby={errors.notes ? "notes-error" : undefined}
        />
        <ErrorText id="notes" error={errors.notes} />
      </div>

      <div aria-live="polite">
        {state.status === "not_configured" && (
          <p role="alert" className="flex gap-2 rounded-xl border-2 border-ink bg-cream p-4 font-semibold">
            <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0" />
            <span>
              Your request was <strong>not sent</strong>. Please call or text{" "}
              <a href={business.phone.href} className="underline">
                {business.phone.display}
              </a>
              .
            </span>
          </p>
        )}
        {state.status === "error" && (
          <p role="alert" className="flex gap-2 rounded-xl border-2 border-ink bg-cream p-4 font-semibold">
            <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0" />
            <span>
              {state.message}{" "}
              <a href={business.phone.href} className="underline">
                {business.phone.display}
              </a>
            </span>
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={pending || processing} className="w-full sm:w-auto">
          {pending ? <LoaderCircle aria-hidden className="animate-spin" /> : <Send aria-hidden />}
          {pending ? "Sending…" : "Get My Free Estimate"}
        </Button>
        <p className="text-sm text-muted">
          Free estimate · No obligation · Or call{" "}
          <a href={business.phone.href} className="font-bold text-ink underline">
            {business.phone.display}
          </a>
        </p>
      </div>
    </form>
  );
}
