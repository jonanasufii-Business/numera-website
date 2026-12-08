import "server-only";

import type { SubmissionKind } from "./schema";

/**
 * Email notification for each new submission, sent with Resend
 * (https://resend.com). Optional: if not configured, nothing is sent.
 *
 *   RESEND_API_KEY  server-only API key
 *   NOTIFY_EMAIL    who receives notifications (comma-separated for several)
 *   NOTIFY_FROM     sender. Until numera-business.com is verified in Resend, keep the
 *                   default "Numera website <onboarding@resend.dev>", which
 *                   can only deliver to the Resend account owner's address.
 */

const LABELS: Record<string, string> = {
  companyName: "Company",
  contactName: "Contact person",
  role: "Role",
  email: "Email",
  phone: "Phone",
  country: "Country",
  industry: "Industry",
  companySize: "Company size",
  currentSystem: "Uses today",
  features: "Interested in",
  additionalInfo: "Additional information",
  message: "Message",
  submittedAt: "Submitted",
};

const TITLES: Record<SubmissionKind, string> = {
  "demo-request": "New demo request",
  application: "New company application",
  contact: "New contact message",
};

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function display(v: unknown): string {
  if (Array.isArray(v)) return v.join(", ");
  if (v === true) return "Yes";
  if (v == null) return "";
  return String(v);
}

export function notificationsConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.NOTIFY_EMAIL);
}

export async function notifyByEmail(opts: {
  kind: SubmissionKind;
  data: Record<string, unknown>;
  id?: string;
  logoPath?: string | null;
  dashboardUrl?: string | null;
}) {
  if (!notificationsConfigured()) return;
  const { kind, data, id, logoPath, dashboardUrl } = opts;

  const who = display(data.companyName) || display(data.contactName);
  const subject = `${TITLES[kind]}: ${who}`.slice(0, 150);

  const rows = Object.entries(LABELS)
    .filter(([k]) => display(data[k]).trim() !== "")
    .map(
      ([k, label]) =>
        `<tr><td style="padding:8px 16px 8px 0;color:#6b665c;vertical-align:top;white-space:nowrap">${esc(label)}</td>` +
        `<td style="padding:8px 0;color:#1d1d1b;white-space:pre-wrap">${esc(display(data[k]))}</td></tr>`,
    )
    .join("");

  const extras = [
    logoPath ? `<p style="margin:8px 0 0;color:#6b665c">Logo uploaded: ${esc(logoPath)}</p>` : "",
    id ? `<p style="margin:8px 0 0;color:#6b665c">Reference: ${esc(id)}</p>` : "",
    dashboardUrl
      ? `<p style="margin:16px 0 0"><a href="${esc(dashboardUrl)}" style="color:#6e5032">Open submissions in Supabase</a></p>`
      : "",
  ].join("");

  const html = `<!doctype html><html><body style="margin:0;background:#f8f6f1;font-family:Arial,Helvetica,sans-serif;font-size:15px">
<div style="max-width:600px;margin:0 auto;padding:32px 24px">
<p style="margin:0 0 4px;color:#6b665c">numera-business.com</p>
<h1 style="margin:0 0 20px;font-size:22px;color:#1d1d1b">${esc(TITLES[kind])}</h1>
<div style="background:#ffffff;border:1px solid #e8ddcc;border-radius:12px;padding:16px 20px">
<table style="border-collapse:collapse;width:100%">${rows}</table>
</div>${extras}
<p style="margin:24px 0 0;color:#6b665c;font-size:13px">Reply to this email to answer ${esc(display(data.contactName) || "them")} directly.</p>
</div></body></html>`;

  const text = Object.entries(LABELS)
    .filter(([k]) => display(data[k]).trim() !== "")
    .map(([k, label]) => `${label}: ${display(data[k])}`)
    .join("\n");

  const to = process.env.NOTIFY_EMAIL!.split(",").map((s) => s.trim()).filter(Boolean);
  const replyTo = typeof data.email === "string" ? data.email : undefined;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.NOTIFY_FROM || "Numera website <onboarding@resend.dev>",
        to,
        subject,
        html,
        text: `${TITLES[kind]}\n\n${text}`,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
      signal: controller.signal,
    });
    if (!res.ok) console.error(`[forms:email] Resend responded ${res.status}`, (await res.text().catch(() => "")).slice(0, 300));
  } catch (err) {
    // The submission is already saved; a failed email must not fail the form.
    console.error("[forms:email] notification failed", err instanceof Error ? err.message : err);
  } finally {
    clearTimeout(timer);
  }
}
