import "server-only";
import { business } from "@/config/business";
import { requestCategories } from "@/config/services";
import { phoneDigits, type ServiceRequestInput } from "./service-request";

/**
 * Lead delivery integration interface.
 *
 * A service request is only reported as "sent" if at least one configured
 * provider accepts it. With no provider configured, the form tells visitors
 * to call instead — it never pretends a request was received.
 *
 * Providers (configure via environment variables, see .env.example):
 *  - Webhook: LEAD_WEBHOOK_URL (+ optional LEAD_WEBHOOK_SECRET) — POSTs JSON.
 *    Works with Zapier, Make, n8n, Slack workflow webhooks, a CRM, etc.
 *  - Resend email: RESEND_API_KEY (+ optional LEAD_EMAIL_TO, default
 *    calljackpro@gmail.com, and optional LEAD_EMAIL_FROM).
 *    Without LEAD_EMAIL_FROM it sends from Resend's shared test sender, which
 *    only delivers to the email address the Resend account was created with.
 */
export type ServiceLead = ServiceRequestInput & {
  serviceLabel: string;
  emergency: boolean;
  submittedAt: string;
  source: string;
};

export interface LeadDeliveryProvider {
  name: string;
  isConfigured(): boolean;
  deliver(lead: ServiceLead): Promise<void>;
}

const webhookProvider: LeadDeliveryProvider = {
  name: "webhook",
  isConfigured: () => Boolean(process.env.LEAD_WEBHOOK_URL),
  async deliver(lead) {
    const res = await fetch(process.env.LEAD_WEBHOOK_URL!, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.LEAD_WEBHOOK_SECRET && { Authorization: `Bearer ${process.env.LEAD_WEBHOOK_SECRET}` }),
      },
      body: JSON.stringify({ type: "service_request", business: business.name, lead }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  },
};

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Resend's shared sender: works with no domain setup, but only delivers to the Resend account's own email. */
const RESEND_TEST_SENDER = `${business.name} Website <onboarding@resend.dev>`;

/** Inbox that receives form requests unless LEAD_EMAIL_TO overrides it. */
const DEFAULT_LEAD_EMAIL_TO = "calljackpro@gmail.com";
const leadEmailTo = () => process.env.LEAD_EMAIL_TO?.trim() || DEFAULT_LEAD_EMAIL_TO;

const resendProvider: LeadDeliveryProvider = {
  name: "resend",
  isConfigured: () => Boolean(process.env.RESEND_API_KEY?.trim()),
  async deliver(lead) {
    const tel = `tel:+1${phoneDigits(lead.phone)}`;
    const rows: [string, string, string?][] = [
      ["Name", lead.name],
      ["Phone", lead.phone, tel],
      ["Service", lead.serviceLabel + (lead.emergency ? " (EMERGENCY)" : "")],
      ["Location / ZIP", lead.location],
      ["Problem", lead.description],
      ["Preferred time", lead.preferredTime || "—"],
      ["Submitted", new Date(lead.submittedAt).toLocaleString("en-US", { timeZone: "America/New_York" }) + " ET"],
    ];
    const cell = ([, v, href]: [string, string, string?]) =>
      href ? `<a href="${escapeHtml(href)}">${escapeHtml(v)}</a>` : escapeHtml(v).replace(/\n/g, "<br>");
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY!.trim()}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.LEAD_EMAIL_FROM?.trim() || RESEND_TEST_SENDER,
        to: leadEmailTo().split(",").map((s) => s.trim()).filter(Boolean),
        subject: `${lead.emergency ? "[URGENT] " : ""}New request: ${lead.serviceLabel} — ${lead.name} (${lead.phone})`,
        text: [
          `New service request from the website. Call back: ${lead.phone}`,
          "",
          ...rows.map(([k, v]) => `${k}: ${v}`),
        ].join("\n"),
        html: `<p style="font-size:16px"><strong>New service request from the website.</strong><br>
<a href="${escapeHtml(tel)}" style="display:inline-block;margin-top:8px;padding:10px 16px;background:#FFCC00;color:#111;font-weight:bold;text-decoration:none;border-radius:8px">Call ${escapeHtml(lead.name)} back: ${escapeHtml(lead.phone)}</a></p>
<table cellpadding="6" style="border-collapse:collapse;font-size:15px">${rows
          .map((r) => `<tr><th align="left" valign="top">${escapeHtml(r[0])}</th><td>${cell(r)}</td></tr>`)
          .join("")}</table>`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}: ${(await res.text()).slice(0, 300)}`);
  },
};

const providers: LeadDeliveryProvider[] = [webhookProvider, resendProvider];

export const isLeadDeliveryConfigured = () => providers.some((p) => p.isConfigured());

export function buildLead(input: ServiceRequestInput): ServiceLead {
  const category = requestCategories.find((c) => c.value === input.service);
  return {
    ...input,
    serviceLabel: category?.label ?? input.service,
    emergency: Boolean(category?.emergency),
    submittedAt: new Date().toISOString(),
    source: business.siteUrl,
  };
}

/** Delivers to every configured provider; succeeds if at least one accepts. */
export async function deliverLead(lead: ServiceLead): Promise<{ delivered: string[]; failed: string[] }> {
  const active = providers.filter((p) => p.isConfigured());
  const results = await Promise.allSettled(active.map((p) => p.deliver(lead)));
  const delivered: string[] = [];
  const failed: string[] = [];
  results.forEach((r, i) => {
    if (r.status === "fulfilled") delivered.push(active[i].name);
    else {
      failed.push(active[i].name);
      console.error(`[lead-delivery] ${active[i].name} failed:`, r.reason);
    }
  });
  return { delivered, failed };
}
