import "server-only";
import nodemailer from "nodemailer";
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
 *  - Gmail: GMAIL_APP_PASSWORD (+ optional GMAIL_USER, default
 *    calljackpro@gmail.com, and LEAD_EMAIL_TO, default the same Gmail address).
 *    Sends through Gmail's SMTP server with a Google App Password.
 */
export type ServiceLead = ServiceRequestInput & {
  serviceLabel: string;
  emergency: boolean;
  submittedAt: string;
  source: string;
  /** Extra labelled details (e.g. Christmas estimate answers), shown after the standard rows. */
  extraRows?: [string, string][];
  /** Label for the free-text field (defaults to "Problem"). */
  descriptionLabel?: string;
};

/** A customer photo attached to a lead. Only emailed — never stored or published by the site. */
export type LeadAttachment = { filename: string; contentType: string; content: Buffer };

export interface LeadDeliveryProvider {
  name: string;
  isConfigured(): boolean;
  deliver(lead: ServiceLead, attachments?: LeadAttachment[]): Promise<void>;
}

const webhookProvider: LeadDeliveryProvider = {
  name: "webhook",
  isConfigured: () => Boolean(process.env.LEAD_WEBHOOK_URL),
  async deliver(lead, attachments = []) {
    const res = await fetch(process.env.LEAD_WEBHOOK_URL!, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.LEAD_WEBHOOK_SECRET && { Authorization: `Bearer ${process.env.LEAD_WEBHOOK_SECRET}` }),
      },
      // Photos are not forwarded to webhooks (only to Gmail); the webhook gets their names and sizes.
      body: JSON.stringify({
        type: "service_request",
        business: business.name,
        lead,
        attachments: attachments.map((a) => ({ filename: a.filename, contentType: a.contentType, size: a.content.length })),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  },
};

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const DEFAULT_GMAIL = "calljackpro@gmail.com";
const gmailUser = () => process.env.GMAIL_USER?.trim() || DEFAULT_GMAIL;
/** App Passwords are shown with spaces ("abcd efgh ijkl mnop"); Gmail wants them without. */
const gmailPassword = () => process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "") ?? "";

const gmailProvider: LeadDeliveryProvider = {
  name: "gmail",
  isConfigured: () => Boolean(gmailPassword()),
  async deliver(lead, attachments = []) {
    const tel = `tel:+1${phoneDigits(lead.phone)}`;
    const rows: [string, string, string?][] = [
      ["Name", lead.name],
      ["Phone", lead.phone, tel],
      ["Service", lead.serviceLabel + (lead.emergency ? " (EMERGENCY)" : "")],
      ["Location / ZIP", lead.location],
      [lead.descriptionLabel ?? "Problem", lead.description || "—"],
      ["Preferred time", lead.preferredTime || "—"],
      ...(lead.extraRows ?? []),
      ...(attachments.length ? ([["Photos", `${attachments.length} attached`]] as [string, string][]) : []),
      ["Submitted", new Date(lead.submittedAt).toLocaleString("en-US", { timeZone: "America/New_York" }) + " ET"],
    ];
    const cell = ([, v, href]: [string, string, string?]) =>
      href ? `<a href="${escapeHtml(href)}">${escapeHtml(v)}</a>` : escapeHtml(v).replace(/\n/g, "<br>");

    const transport = nodemailer.createTransport({
      service: "gmail",
      auth: { user: gmailUser(), pass: gmailPassword() },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
    await transport.sendMail({
      from: { name: `${business.name} Website`, address: gmailUser() },
      to: (process.env.LEAD_EMAIL_TO?.trim() || gmailUser()).split(",").map((s) => s.trim()).filter(Boolean),
      subject: `${lead.emergency ? "[URGENT] " : ""}New request: ${lead.serviceLabel} — ${lead.name} (${lead.phone})`,
      attachments: attachments.map((a) => ({ filename: a.filename, content: a.content, contentType: a.contentType })),
      text: [`New service request from the website. Call back: ${lead.phone}`, "", ...rows.map(([k, v]) => `${k}: ${v}`)].join(
        "\n",
      ),
      html: `<p style="font-size:16px"><strong>New service request from the website.</strong><br>
<a href="${escapeHtml(tel)}" style="display:inline-block;margin-top:8px;padding:10px 16px;background:#FFCC00;color:#111;font-weight:bold;text-decoration:none;border-radius:8px">Call ${escapeHtml(lead.name)} back: ${escapeHtml(lead.phone)}</a></p>
<table cellpadding="6" style="border-collapse:collapse;font-size:15px">${rows
        .map((r) => `<tr><th align="left" valign="top">${escapeHtml(r[0])}</th><td>${cell(r)}</td></tr>`)
        .join("")}</table>`,
    });
  },
};

const providers: LeadDeliveryProvider[] = [webhookProvider, gmailProvider];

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
export async function deliverLead(
  lead: ServiceLead,
  attachments: LeadAttachment[] = [],
): Promise<{ delivered: string[]; failed: string[] }> {
  const active = providers.filter((p) => p.isConfigured());
  const results = await Promise.allSettled(active.map((p) => p.deliver(lead, attachments)));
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
