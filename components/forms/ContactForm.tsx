"use client";

import { useState } from "react";
import { t } from "@/lib/i18n";
import { contactSchema } from "@/lib/submissions/schema";
import { Consent, Honeypot, TextArea, TextField } from "./fields";
import { Failure, Success } from "./Outcome";
import { useSubmission } from "./useSubmission";
import styles from "./forms.module.css";

const empty = { contactName: "", email: "", companyName: "", message: "", consent: false };

export function ContactForm() {
  const [v, setV] = useState(empty);
  const { state, errors, validate, send, clearError } = useSubmission("contact");

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setV((s) => ({ ...s, [k]: e.target.value }));
    clearError(k);
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const website = (new FormData(e.currentTarget).get("website") as string) ?? "";
    const values = { ...v, website };
    if (!validate(contactSchema, values)) return;
    send(values);
  };

  if (state.phase === "success") {
    return (
      <Success state={state} title="Message sent">
        <p>We&apos;ll reply to {v.email} as soon as we can, usually within two working days.</p>
      </Success>
    );
  }

  const sending = state.phase === "sending";
  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate aria-busy={sending}>
      {state.phase === "failed" && <Failure state={state} />}
      <div className={styles.row2}>
        <TextField name="contactName" label="Your name" autoComplete="name" value={v.contactName} onChange={set("contactName")} error={errors.contactName} />
        <TextField name="email" type="email" label="Email" autoComplete="email" inputMode="email" value={v.email} onChange={set("email")} error={errors.email} />
      </div>
      <TextField name="companyName" label="Company" optional autoComplete="organization" value={v.companyName} onChange={set("companyName")} error={errors.companyName} />
      <TextArea name="message" label="Message" value={v.message} onChange={set("message")} error={errors.message} rows={6} />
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
          {sending ? t.forms.sending : "Send message"}
        </button>
      </div>
    </form>
  );
}
