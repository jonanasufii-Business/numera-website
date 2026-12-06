import "server-only";

import { NextResponse } from "next/server";
import type { z } from "zod";
import { flattenErrors, validateLogo, type SubmissionKind, type SubmissionResult } from "./schema";
import { clientIp, forwardSubmission, rateLimited } from "./server";

const STATUS: Record<SubmissionResult["status"], number> = {
  submitted: 200,
  mock: 200,
  invalid: 422,
  unavailable: 503,
  error: 502,
};

function reply(result: SubmissionResult) {
  return NextResponse.json(result, { status: STATUS[result.status], headers: { "Cache-Control": "no-store" } });
}

/** Shared POST handler: rate limit → parse → validate → forward. */
export async function handleSubmission<S extends z.ZodTypeAny>(
  req: Request,
  kind: SubmissionKind,
  schema: S,
  opts: { allowLogo?: boolean } = {},
) {
  if (rateLimited(clientIp(req))) {
    return NextResponse.json({ status: "error", message: "Too many requests. Try again later." }, { status: 429 });
  }

  let raw: Record<string, unknown>;
  let logo: File | null = null;
  const type = req.headers.get("content-type") ?? "";

  try {
    if (type.includes("multipart/form-data")) {
      const fd = await req.formData();
      raw = {};
      for (const [k, v] of fd.entries()) {
        if (k === "logo") {
          if (opts.allowLogo && v instanceof File) logo = v;
          continue;
        }
        if (k === "features") {
          (raw.features as string[] | undefined) ??= [];
          (raw.features as string[]).push(String(v));
          continue;
        }
        raw[k] = v === "true" ? true : v;
      }
    } else {
      raw = (await req.json()) as Record<string, unknown>;
    }
  } catch {
    return reply({ status: "invalid", fieldErrors: { form: "The form couldn't be read. Reload the page and try again." } });
  }

  const parsed = schema.safeParse(raw);
  const logoError = opts.allowLogo ? validateLogo(logo) : null;
  if (!parsed.success || logoError) {
    const fieldErrors = parsed.success ? {} : flattenErrors(parsed.error);
    if (logoError) fieldErrors.logo = logoError;
    // Honeypot filled: pretend success without forwarding.
    if (fieldErrors.website) return reply({ status: "submitted" });
    return reply({ status: "invalid", fieldErrors });
  }

  const { website: _hp, ...data } = parsed.data as Record<string, unknown>;
  void _hp;
  const result = await forwardSubmission(kind, { ...data, submittedAt: new Date().toISOString() }, logo);
  return reply(result);
}
