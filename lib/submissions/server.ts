import "server-only";

import type { SubmissionKind, SubmissionResult } from "./schema";

/**
 * Server-side integration layer.
 *
 * The marketing site never stores applications itself and never talks to the
 * application's database. It forwards validated submissions to the secure
 * submission API that the application backend team provides.
 *
 *   NUMERA_SUBMISSIONS_API_URL  e.g. https://app.numera.com/api/public
 *   NUMERA_SUBMISSIONS_API_KEY  server-to-server credential (never NEXT_PUBLIC)
 *
 * Endpoints expected (adjust ENDPOINTS once the contract is final):
 *   POST {URL}/demo-requests      application/json
 *   POST {URL}/applications       multipart/form-data (fields + optional "logo")
 *   POST {URL}/contact-messages   application/json
 * Expected success response: 2xx with optional JSON { reference: string }.
 */

const ENDPOINTS: Record<SubmissionKind, string> = {
  "demo-request": "demo-requests",
  application: "applications",
  contact: "contact-messages",
};

const TIMEOUT_MS = 10_000;

function mode(): "live" | "mock" | "unconfigured" {
  if (process.env.NUMERA_SUBMISSIONS_API_URL) return "live";
  const isProductionSite = process.env.NEXT_PUBLIC_SITE_ENV === "production";
  // Production never fakes success.
  if (!isProductionSite && process.env.NUMERA_FORMS_MODE === "mock") return "mock";
  return "unconfigured";
}

export async function forwardSubmission(
  kind: SubmissionKind,
  data: Record<string, unknown>,
  logo?: File | null,
): Promise<SubmissionResult> {
  const m = mode();

  if (m === "mock") {
    // Development-only: nothing leaves this server.
    await new Promise((r) => setTimeout(r, 700));
    const reference = `MOCK-${kind.toUpperCase()}-${Date.now().toString(36).toUpperCase()}`;
    console.info(`[forms:mock] ${kind} accepted locally, not sent`, { reference, fields: Object.keys(data) });
    return { status: "mock", reference };
  }

  if (m === "unconfigured") {
    console.error(`[forms] ${kind} rejected: NUMERA_SUBMISSIONS_API_URL is not configured`);
    return { status: "unavailable" };
  }

  const base = process.env.NUMERA_SUBMISSIONS_API_URL!.replace(/\/+$/, "");
  const url = `${base}/${ENDPOINTS[kind]}`;
  const headers: Record<string, string> = { Accept: "application/json", "X-Numera-Source": "marketing-site" };
  if (process.env.NUMERA_SUBMISSIONS_API_KEY) headers.Authorization = `Bearer ${process.env.NUMERA_SUBMISSIONS_API_KEY}`;

  let body: BodyInit;
  if (logo && logo.size > 0) {
    const fd = new FormData();
    for (const [k, v] of Object.entries(data)) fd.append(k, Array.isArray(v) ? JSON.stringify(v) : String(v ?? ""));
    fd.append("logo", logo, logo.name || "logo");
    body = fd;
  } else {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(data);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { method: "POST", headers, body, signal: controller.signal, cache: "no-store" });
    if (!res.ok) {
      console.error(`[forms] ${kind} upstream responded ${res.status}`);
      return res.status >= 500 || res.status === 404 ? { status: "unavailable" } : { status: "error" };
    }
    const json = (await res.json().catch(() => ({}))) as { reference?: string };
    return { status: "submitted", reference: json.reference };
  } catch (err) {
    console.error(`[forms] ${kind} upstream request failed`, err instanceof Error ? err.message : err);
    return { status: "unavailable" };
  } finally {
    clearTimeout(timer);
  }
}

/* ---- Best-effort in-memory rate limit (per server instance). ----
   Use your hosting provider's WAF / rate limiting for real protection. */
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

export function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_HITS;
}

export function clientIp(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}
