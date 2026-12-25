"use client";

import { useState } from "react";
import { t } from "@/lib/i18n";
import { demoRequestSchema } from "@/lib/submissions/schema";
import { Consent, FormBanner, Honeypot, TextArea, TextField } from "./fields";
import { Failure, Success } from "./Outcome";
import { useSubmission } from "./useSubmission";
import styles from "./forms.module.css";

const empty = { contactName: "", email: "", companyName: "", phone: "", country: "", message: "", consent: false };

export function DemoRequestForm() {
  const [v, setV] = useState(empty);
  const { state, errors, validate, send, clearError } = useSubmission("demo-request");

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
      <Success state={state} title="Request received">
        <p>
          Thanks, {v.contactName.split(" ")[0]}. We&apos;ll email {v.email} within two working days to find a time that suits
          you.
        </p>
      </Success>
    );
  }

  const sending = state.phase === "sending";
  const errorCount = Object.keys(errors).length;

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate aria-busy={sending}>
      {state.phase === "failed" && <Failure state={state} />}
      {errorCount > 1 && <FormBanner tone="error">{t.forms.errors.fixFields}</FormBanner>}
      <div className={styles.row2}>
        <TextField name="contactName" label="Your name" autoComplete="name" value={v.contactName} onChange={set("contactName")} error={errors.contactName} />
        <TextField name="companyName" label="Company" autoComplete="organization" value={v.companyName} onChange={set("companyName")} error={errors.companyName} />
      </div>
      <div className={styles.row2}>
        <TextField name="email" type="email" label="Business email" autoComplete="email" inputMode="email" placeholder="name@company.com" value={v.email} onChange={set("email")} error={errors.email} />
        <TextField name="phone" type="tel" label="Phone" optional autoComplete="tel" inputMode="tel" value={v.phone} onChange={set("phone")} error={errors.phone} />
      </div>
      <TextField name="country" label="Country" autoComplete="country-name" value={v.country} onChange={set("country")} error={errors.country} />
      <TextArea
        name="message"
        label="What would you like to see?"
        optional
        placeholder="We sell tiles and sanitary products from two showrooms and want to stop tracking reservations in Excel."
        value={v.message}
        onChange={set("message")}
        error={errors.message}
      />
      <Consent
        checked={v.consent}
        onChange={(c) => {
          setV((s) => ({ ...s, consent: c }));
          clearError("consent");
        }}
        error={errors.consent}
      />
      <Honeypot />
      <div className={styles.actions}>
        <button type="submit" className="btn" disabled={sending}>
          {sending ? t.forms.sending : t.cta.bookWalkthrough}
        </button>
      </div>
    </form>
  );
}
