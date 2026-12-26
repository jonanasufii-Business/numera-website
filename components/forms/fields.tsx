"use client";

import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { t } from "@/lib/i18n";
import styles from "./forms.module.css";

type Base = { name: string; label: string; error?: string; hint?: string; optional?: boolean; optionalLabel?: string };

function Wrap({ name, label, error, hint, optional, optionalLabel = t.forms.optional.toLowerCase(), children }: Base & { children: ReactNode }) {
  return (
    <div className={styles.field} data-invalid={!!error}>
      <label htmlFor={name} className={styles.label}>
        {label}
        {optional && <span className={styles.optional}> ({optionalLabel})</span>}
      </label>
      {hint && (
        <p id={`${name}-hint`} className={styles.hint}>
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${name}-error`} className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function describedBy(name: string, error?: string, hint?: string) {
  return [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ") || undefined;
}

export function TextField({ name, label, error, hint, optional, optionalLabel, ...rest }: Base & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <Wrap name={name} label={label} error={error} hint={hint} optional={optional} optionalLabel={optionalLabel}>
      <input
        id={name}
        name={name}
        className={styles.input}
        aria-invalid={!!error}
        aria-describedby={describedBy(name, error, hint)}
        required={!optional}
        {...rest}
      />
    </Wrap>
  );
}

export function TextArea({ name, label, error, hint, optional, optionalLabel, ...rest }: Base & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <Wrap name={name} label={label} error={error} hint={hint} optional={optional} optionalLabel={optionalLabel}>
      <textarea
        id={name}
        name={name}
        className={`${styles.input} ${styles.textarea}`}
        aria-invalid={!!error}
        aria-describedby={describedBy(name, error, hint)}
        required={!optional}
        rows={4}
        {...rest}
      />
    </Wrap>
  );
}

export function SelectField({
  name,
  label,
  error,
  hint,
  optional,
  options,
  placeholder = "Choose…",
  ...rest
}: Base & SelectHTMLAttributes<HTMLSelectElement> & { options: readonly string[]; placeholder?: string }) {
  return (
    <Wrap name={name} label={label} error={error} hint={hint} optional={optional}>
      <select
        id={name}
        name={name}
        className={`${styles.input} ${styles.select}`}
        aria-invalid={!!error}
        aria-describedby={describedBy(name, error, hint)}
        required={!optional}
        {...rest}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </Wrap>
  );
}

export function ChoiceGroup({
  name,
  label,
  options,
  values,
  onChange,
  error,
  hint,
}: {
  name: string;
  label: string;
  options: readonly string[];
  values: string[];
  onChange: (v: string[]) => void;
  error?: string;
  hint?: string;
}) {
  return (
    <fieldset className={styles.fieldset} data-invalid={!!error} aria-describedby={describedBy(name, error, hint)}>
      <legend className={styles.label}>{label}</legend>
      {hint && (
        <p id={`${name}-hint`} className={styles.hint}>
          {hint}
        </p>
      )}
      <div className={styles.choices}>
        {options.map((o) => {
          const checked = values.includes(o);
          return (
            <label key={o} className={styles.choice} data-checked={checked}>
              <input
                type="checkbox"
                name={name}
                value={o}
                checked={checked}
                onChange={() => onChange(checked ? values.filter((v) => v !== o) : [...values, o])}
              />
              <span>{o}</span>
            </label>
          );
        })}
      </div>
      {error && (
        <p id={`${name}-error`} className={styles.error} role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}

const consentText: [string, string, string] = ["Numera may contact me about this request. See the ", "privacy policy", "."];

export function Consent({
  checked,
  onChange,
  error,
  text = consentText,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string;
  /** Text before the privacy link, the link, text after it. */
  text?: [string, string, string];
}) {
  return (
    <div className={styles.field} data-invalid={!!error}>
      <label className={styles.consent}>
        <input
          type="checkbox"
          name="consent"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={!!error}
          aria-describedby={error ? "consent-error" : undefined}
        />
        <span>
          {text[0]}
          <a href="/privacy">{text[1]}</a>
          {text[2]}
        </span>
      </label>
      {error && (
        <p id="consent-error" className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

/** Hidden from people; bots tend to fill it in. */
export function Honeypot() {
  return (
    <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
      <label htmlFor="website">Website</label>
      <input id="website" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
    </div>
  );
}

export function FormBanner({ tone, children }: { tone: "error" | "mock" | "info"; children: ReactNode }) {
  return (
    <div className={styles.banner} data-tone={tone} role={tone === "error" ? "alert" : "status"}>
      {children}
    </div>
  );
}
