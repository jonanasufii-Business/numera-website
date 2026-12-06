"use client";

import { useEffect, useRef, useState } from "react";
import { t } from "@/lib/i18n";
import {
  applicationSchema,
  COMPANY_SIZES,
  CURRENT_SYSTEMS,
  FEATURES,
  INDUSTRIES,
  validateLogo,
} from "@/lib/submissions/schema";
import { ChoiceGroup, Consent, FormBanner, Honeypot, SelectField, TextArea, TextField } from "./fields";
import { Failure, Success } from "./Outcome";
import { useSubmission } from "./useSubmission";
import styles from "./forms.module.css";

const STEPS = [
  { name: "Company", fields: ["companyName", "country", "industry", "companySize", "logo"] },
  { name: "Contact", fields: ["contactName", "role", "email", "phone"] },
  { name: "Your needs", fields: ["currentSystem", "features", "additionalInfo"] },
  { name: "Review", fields: ["consent"] },
] as const;

const empty = {
  companyName: "",
  country: "",
  industry: "",
  companySize: "",
  contactName: "",
  role: "",
  email: "",
  phone: "",
  currentSystem: "",
  features: [] as string[],
  additionalInfo: "",
  consent: false,
};

type Values = typeof empty;

export function ApplicationForm() {
  const [step, setStep] = useState(0);
  const [v, setV] = useState<Values>(empty);
  const [logo, setLogo] = useState<File | null>(null);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const { state, errors, setErrors, validate, send, clearError } = useSubmission("application");

  useEffect(() => {
    if (!logo) {
      setLogoUrl(null);
      return;
    }
    const url = URL.createObjectURL(logo);
    setLogoUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [logo]);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setV((s) => ({ ...s, [k]: e.target.value }));
    clearError(k);
  };

  const goTo = (i: number) => {
    setStep(i);
    requestAnimationFrame(() => {
      headingRef.current?.focus();
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const stepValid = (i: number) => {
    const fields = STEPS[i].fields as readonly string[];
    const ok = validate(applicationSchema, { ...v, website: "" }, [...fields]);
    if (fields.includes("logo")) {
      const logoError = validateLogo(logo);
      if (logoError) {
        setErrors((e) => ({ ...e, logo: logoError }));
        return false;
      }
    }
    return ok;
  };

  const next = () => {
    if (stepValid(step)) goTo(step + 1);
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step < STEPS.length - 1) {
      next();
      return;
    }
    const website = (new FormData(e.currentTarget).get("website") as string) ?? "";
    if (!validate(applicationSchema, { ...v, website })) {
      // jump back to the first step with an error
      const r = applicationSchema.safeParse({ ...v, website });
      if (!r.success) {
        const firstField = String(r.error.issues[0]?.path[0] ?? "");
        const idx = STEPS.findIndex((s) => (s.fields as readonly string[]).includes(firstField));
        if (idx >= 0 && idx !== step) goTo(idx);
      }
      return;
    }
    const fd = new FormData();
    for (const [k, val] of Object.entries(v)) {
      if (Array.isArray(val)) val.forEach((x) => fd.append(k, x));
      else fd.append(k, String(val));
    }
    fd.append("website", website);
    if (logo) fd.append("logo", logo);
    send(fd);
  };

  if (state.phase === "success") {
    return (
      <Success state={state} title="Application received">
        <p>
          Thank you. Our team reviews every application before company access is activated. We&apos;ll contact{" "}
          {v.contactName.split(" ")[0]} at {v.email} with next steps, usually within three working days.
        </p>
      </Success>
    );
  }

  const sending = state.phase === "sending";

  return (
    <form ref={formRef} className={styles.form} onSubmit={onSubmit} noValidate aria-busy={sending}>
      <ol className={styles.progress} aria-label="Application progress">
        {STEPS.map((s, i) => (
          <li key={s.name} data-state={i < step ? "done" : i === step ? "current" : "next"} aria-current={i === step ? "step" : undefined}>
            {i < step ? (
              <button type="button" onClick={() => goTo(i)}>
                <span className="sr-only">Edit step {i + 1}: </span>
                {s.name}
              </button>
            ) : (
              <span>{s.name}</span>
            )}
          </li>
        ))}
      </ol>

      <h2 ref={headingRef} tabIndex={-1} className={styles.stepTitle}>
        <span className={styles.stepCount}>
          Step {step + 1} of {STEPS.length}
        </span>
        {["About your company", "Who should we talk to?", "What do you need?", "Check and send"][step]}
      </h2>

      {state.phase === "failed" && <Failure state={state} />}

      {step === 0 && (
        <>
          <TextField name="companyName" label="Company name" autoComplete="organization" value={v.companyName} onChange={set("companyName")} error={errors.companyName} />
          <div className={styles.row2}>
            <TextField name="country" label="Country" autoComplete="country-name" value={v.country} onChange={set("country")} error={errors.country} />
            <SelectField name="industry" label="Industry" options={INDUSTRIES} value={v.industry} onChange={set("industry")} error={errors.industry} />
          </div>
          <SelectField name="companySize" label="Company size" hint="Number of people working in the business." options={COMPANY_SIZES} value={v.companySize} onChange={set("companySize")} error={errors.companySize} />
          <div className={styles.field} data-invalid={!!errors.logo}>
            <label htmlFor="logo" className={styles.label}>
              Company logo <span className={styles.optional}>(optional)</span>
            </label>
            <p id="logo-hint" className={styles.hint}>
              PNG, JPG or WebP, up to 2 MB. Helps us prepare your demo.
            </p>
            <div className={styles.file}>
              {logoUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={logoUrl} alt="Selected logo preview" className={styles.logoPreview} />
              )}
              <input
                id="logo"
                name="logo"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                aria-describedby={errors.logo ? "logo-hint logo-error" : "logo-hint"}
                aria-invalid={!!errors.logo}
                onChange={(e) => {
                  const f = e.target.files?.[0] ?? null;
                  const err = validateLogo(f);
                  if (err) {
                    setErrors((x) => ({ ...x, logo: err }));
                    setLogo(null);
                    e.target.value = "";
                  } else {
                    clearError("logo");
                    setLogo(f);
                  }
                }}
              />
              {logo && (
                <button type="button" className={styles.linkButton} onClick={() => setLogo(null)}>
                  Remove
                </button>
              )}
            </div>
            {errors.logo && (
              <p id="logo-error" className={styles.error} role="alert">
                {errors.logo}
              </p>
            )}
          </div>
        </>
      )}

      {step === 1 && (
        <>
          <div className={styles.row2}>
            <TextField name="contactName" label="Contact person" autoComplete="name" value={v.contactName} onChange={set("contactName")} error={errors.contactName} />
            <TextField name="role" label="Role" optional autoComplete="organization-title" placeholder="Owner" value={v.role} onChange={set("role")} error={errors.role} />
          </div>
          <div className={styles.row2}>
            <TextField name="email" type="email" label="Business email" autoComplete="email" inputMode="email" placeholder="name@company.com" value={v.email} onChange={set("email")} error={errors.email} />
            <TextField name="phone" type="tel" label="Phone" autoComplete="tel" inputMode="tel" placeholder="+389 70 123 456" value={v.phone} onChange={set("phone")} error={errors.phone} />
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <SelectField
            name="currentSystem"
            label="How do you manage the business today?"
            options={CURRENT_SYSTEMS}
            value={v.currentSystem}
            onChange={set("currentSystem")}
            error={errors.currentSystem}
          />
          <ChoiceGroup
            name="features"
            label="Which areas matter most?"
            hint="Choose all that apply."
            options={FEATURES}
            values={v.features}
            onChange={(features) => {
              setV((s) => ({ ...s, features }));
              clearError("features");
            }}
            error={errors.features}
          />
          <TextArea
            name="additionalInfo"
            label="Anything else we should know?"
            optional
            placeholder="Number of locations, products you sell, how many people would use Numera…"
            value={v.additionalInfo}
            onChange={set("additionalInfo")}
            error={errors.additionalInfo}
          />
        </>
      )}

      {step === 3 && (
        <>
          <dl className={styles.review}>
            <ReviewRow label="Company" value={`${v.companyName}, ${v.country}`} onEdit={() => goTo(0)} />
            <ReviewRow label="Industry and size" value={`${v.industry} · ${v.companySize} people`} onEdit={() => goTo(0)} />
            <ReviewRow label="Logo" value={logo ? logo.name : "Not added"} onEdit={() => goTo(0)} />
            <ReviewRow label="Contact" value={`${v.contactName}${v.role ? `, ${v.role}` : ""} · ${v.email} · ${v.phone}`} onEdit={() => goTo(1)} />
            <ReviewRow label="Today" value={v.currentSystem} onEdit={() => goTo(2)} />
            <ReviewRow label="Interested in" value={v.features.join(", ")} onEdit={() => goTo(2)} />
          </dl>
          <FormBanner tone="info">
            Applications are reviewed by the Numera team before company access is activated. Submitting doesn&apos;t create an
            account or commit you to anything.
          </FormBanner>
          <Consent
            checked={v.consent}
            onChange={(c) => {
              setV((s) => ({ ...s, consent: c }));
              clearError("consent");
            }}
            error={errors.consent}
          />
        </>
      )}

      <Honeypot />

      <div className={styles.actions}>
        {step > 0 && (
          <button type="button" className="btn btn--secondary" onClick={() => goTo(step - 1)} disabled={sending}>
            Back
          </button>
        )}
        <button type="submit" className="btn" disabled={sending}>
          {step < STEPS.length - 1 ? "Continue" : sending ? t.forms.sending : "Send application"}
        </button>
      </div>
    </form>
  );
}

function ReviewRow({ label, value, onEdit }: { label: string; value: string; onEdit: () => void }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{value || "—"}</dd>
      <button type="button" className={styles.linkButton} onClick={onEdit} aria-label={`Edit ${label.toLowerCase()}`}>
        Edit
      </button>
    </div>
  );
}
