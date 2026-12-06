"use client";

import { useState } from "react";
import type { z } from "zod";
import { track } from "@/lib/analytics";
import { submit } from "@/lib/submissions/client";
import { flattenErrors, type SubmissionKind, type SubmissionResult } from "@/lib/submissions/schema";

export type FormState =
  | { phase: "idle" }
  | { phase: "sending" }
  | { phase: "success"; mock: boolean; reference?: string }
  | { phase: "failed"; reason: "unavailable" | "error" };

/** Client-side validate → submit → map result to UI state. */
export function useSubmission(kind: SubmissionKind) {
  const [state, setState] = useState<FormState>({ phase: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate<S extends z.ZodTypeAny>(schema: S, values: unknown, fields?: string[]) {
    const r = schema.safeParse(values);
    if (r.success) {
      if (fields) setErrors((e) => Object.fromEntries(Object.entries(e).filter(([k]) => !fields.includes(k))));
      else setErrors({});
      return true;
    }
    let errs = flattenErrors(r.error);
    if (fields) {
      errs = Object.fromEntries(Object.entries(errs).filter(([k]) => fields.includes(k)));
      if (Object.keys(errs).length === 0) {
        setErrors((e) => Object.fromEntries(Object.entries(e).filter(([k]) => !fields.includes(k))));
        return true;
      }
    }
    setErrors(errs);
    requestAnimationFrame(() => {
      const first = document.querySelector<HTMLElement>("[aria-invalid='true']");
      first?.focus();
    });
    return false;
  }

  async function send(body: Record<string, unknown> | FormData) {
    setState({ phase: "sending" });
    const result: SubmissionResult = await submit(kind, body);
    switch (result.status) {
      case "submitted":
        track("form_submitted", { form: kind });
        setState({ phase: "success", mock: false, reference: result.reference });
        break;
      case "mock":
        setState({ phase: "success", mock: true, reference: result.reference });
        break;
      case "invalid":
        setErrors(result.fieldErrors);
        setState({ phase: "idle" });
        break;
      default:
        setState({ phase: "failed", reason: result.status === "unavailable" ? "unavailable" : "error" });
    }
  }

  const clearError = (name: string) =>
    setErrors((e) => {
      if (!e[name]) return e;
      const next = { ...e };
      delete next[name];
      return next;
    });

  return { state, setState, errors, setErrors, validate, send, clearError };
}
