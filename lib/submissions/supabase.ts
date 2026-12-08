import "server-only";

import type { SubmissionKind } from "./schema";

/**
 * Saves website submissions to Supabase using the PUBLIC (anon/publishable)
 * key. Row-level security allows this key to INSERT only (see
 * supabase/schema.sql), so the website can never read submissions back.
 * Never use the service-role / secret key here.
 *
 *   NUMERA_SUPABASE_URL  https://<project-ref>.supabase.co
 *   NUMERA_SUPABASE_KEY  anon (legacy JWT) or publishable (sb_publishable_…) key
 */

const TABLE = "website_submissions";
const BUCKET = "application-logos";
const TIMEOUT_MS = 10_000;

export function supabaseConfigured() {
  return Boolean(process.env.NUMERA_SUPABASE_URL && process.env.NUMERA_SUPABASE_KEY);
}

export function supabaseProjectRef(): string | null {
  try {
    return new URL(process.env.NUMERA_SUPABASE_URL!).hostname.split(".")[0] || null;
  } catch {
    return null;
  }
}

function headers(extra: Record<string, string> = {}) {
  const key = process.env.NUMERA_SUPABASE_KEY!;
  const h: Record<string, string> = { apikey: key, ...extra };
  // Legacy anon keys are JWTs and also go in Authorization; new publishable keys don't.
  if (key.startsWith("eyJ")) h.Authorization = `Bearer ${key}`;
  return h;
}

async function call(url: string, init: RequestInit) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, { ...init, signal: controller.signal, cache: "no-store" });
  } finally {
    clearTimeout(timer);
  }
}

function safeFileName(name: string, type: string) {
  const ext = type === "image/png" ? "png" : type === "image/webp" ? "webp" : "jpg";
  const base = name
    .replace(/\.[^.]+$/, "")
    .normalize("NFKD")
    .replace(/[^a-zA-Z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `${base || "logo"}.${ext}`;
}

export type SavedSubmission = { id: string; logoPath: string | null };

export async function saveToSupabase(
  kind: SubmissionKind,
  data: Record<string, unknown>,
  logo?: File | null,
): Promise<SavedSubmission> {
  const base = process.env.NUMERA_SUPABASE_URL!.replace(/\/+$/, "");
  const id = crypto.randomUUID();

  // 1. Optional logo → private bucket, under the submission id
  let logoPath: string | null = null;
  if (logo && logo.size > 0) {
    const path = `${id}/${safeFileName(logo.name || "logo", logo.type)}`;
    const res = await call(`${base}/storage/v1/object/${BUCKET}/${path}`, {
      method: "POST",
      headers: headers({ "Content-Type": logo.type, "x-upsert": "false" }),
      body: Buffer.from(await logo.arrayBuffer()),
    });
    if (res.ok) logoPath = `${BUCKET}/${path}`;
    else console.error(`[forms:supabase] logo upload failed ${res.status}`, await res.text().catch(() => ""));
  }

  // 2. The submission row. Common fields get columns; everything is kept in payload.
  const str = (k: string) => (typeof data[k] === "string" && data[k] ? (data[k] as string) : null);
  const row = {
    id,
    kind,
    company_name: str("companyName"),
    contact_name: str("contactName"),
    email: str("email"),
    phone: str("phone"),
    country: str("country"),
    payload: data,
    logo_path: logoPath,
    source: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://numera-business.com").hostname,
  };

  const res = await call(`${base}/rest/v1/${TABLE}`, {
    method: "POST",
    headers: headers({ "Content-Type": "application/json", Prefer: "return=minimal" }),
    body: JSON.stringify(row),
  });
  if (!res.ok) {
    throw new Error(`Supabase insert failed ${res.status}: ${(await res.text().catch(() => "")).slice(0, 300)}`);
  }
  return { id, logoPath };
}
