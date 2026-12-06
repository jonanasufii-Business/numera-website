"use client";

import type { SubmissionKind, SubmissionResult } from "./schema";

/**
 * Browser-side submit helper. Always posts to this site's own API routes,
 * which validate and forward server-side. No credentials ever reach the browser.
 */
const ROUTES: Record<SubmissionKind, string> = {
  "demo-request": "/api/demo-request",
  application: "/api/application",
  contact: "/api/contact",
};

export async function submit(kind: SubmissionKind, body: Record<string, unknown> | FormData): Promise<SubmissionResult> {
  try {
    const isForm = body instanceof FormData;
    const res = await fetch(ROUTES[kind], {
      method: "POST",
      headers: isForm ? undefined : { "Content-Type": "application/json" },
      body: isForm ? body : JSON.stringify(body),
    });
    const json = (await res.json().catch(() => null)) as SubmissionResult | null;
    if (json && "status" in json) return json;
    return { status: res.status === 503 ? "unavailable" : "error" };
  } catch {
    return { status: "error" };
  }
}
