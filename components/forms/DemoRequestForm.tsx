"use client";

import { useState } from "react";
import { walkthrough } from "@/content/walkthrough";
import type { Locale } from "@/lib/i18n/config";
import { demoRequestSchema } from "@/lib/submissions/schema";
import { Consent, FormBanner, Honeypot, TextArea, TextField } from "./fields";
import { Failure, Success } from "./Outcome";
import { useSubmission } from "./useSubmission";
import styles from "./forms.module.css";

const empty = { contactName: "", email: "", companyName: "", phone: "", country: "", message: "", consent: false };

export function DemoRequestForm({ locale = "en" }: { locale?: Locale }) {
  const c = walkthrough[locale].form;
  const [v, setV] = useState(empty);
  const { state, errors: rawErrors, validate, send, clearError } = useSubmission("demo-request");
  const errors: Record<string, string> = Object.fromEntries(
    Object.entries(rawErrors).map(([field, message]) => [field, c.errors?.[field] ?? message]),
  );

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setV((s) => ({ ...s, [k]: e.target.value }));
    clearError(k);
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const website = (new FormData(e.currentTarget).get("website") as string) ?? "";
    const values = { ...v, website };
    if (!validate(demoRequestSchema, values)) return;
    send(values);
  };

  if (state.phase === "success") {
    return (
      <Success state={state} title={c.successTitle} reference={c.reference} home={c.home} homePath={c.homePath}>
        <p>{c.success(v.contactName.trim().split(" ")[0], v.email)}</p>
      </Success>
    );
  }

  const sending = state.phase === "sending";
  const errorCount = Object.keys(errors).length;

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate aria-busy={sending}>
      {state.phase === "failed" && <Failure state={state} generic={c.generic} unavailable={c.unavailable} />}
      {errorCount > 1 && <FormBanner tone="error">{c.fixFields}</FormBanner>}
      <div className={styles.row2}>
        <TextField name="contactName" label={c.contactName} autoComplete="name" value={v.contactName} onChange={set("contactName")} error={errors.contactName} />
        <TextField name="companyName" label={c.companyName} autoComplete="organization" value={v.companyName} onChange={set("companyName")} error={errors.companyName} />
      </div>
      <div className={styles.row2}>
        <TextField name="email" type="email" label={c.email} autoComplete="email" inputMode="email" placeholder={c.emailPlaceholder} value={v.email} onChange={set("email")} error={errors.email} />
        <TextField name="phone" type="tel" label={c.phone} optional optionalLabel={c.optional} autoComplete="tel" inputMode="tel" value={v.phone} onChange={set("phone")} error={errors.phone} />
      </div>
      <TextField name="country" label={c.country} autoComplete="country-name" value={v.country} onChange={set("country")} error={errors.country} />
      <TextArea
        name="message"
        label={c.message}
        optional
        optionalLabel={c.optional}
        placeholder={c.messagePlaceholder}
        value={v.message}
        onChange={set("message")}
        error={errors.message}
      />
      <Consent
        text={c.consent}
        checked={v.consent}
        onChange={(checked) => {
          setV((s) => ({ ...s, consent: checked }));
          clearError("consent");
        }}
        error={errors.consent}
      />
      <Honeypot />
      <div className={styles.actions}>
        <button type="submit" className="btn" disabled={sending}>
          {sending ? c.sending : c.submit}
        </button>
      </div>
    </form>
  );
}
