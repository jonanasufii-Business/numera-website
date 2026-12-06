"use client";

import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { t } from "@/lib/i18n";
import { FormBanner } from "./fields";
import type { FormState } from "./useSubmission";
import styles from "./forms.module.css";

export function Success({
  state,
  title,
  children,
}: {
  state: Extract<FormState, { phase: "success" }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className={styles.success} role="status" tabIndex={-1} ref={(el) => el?.focus()}>
      {state.mock && <FormBanner tone="mock">{t.forms.mockNotice}</FormBanner>}
      <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true" className={styles.successIcon}>
        <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M15 24.5l6 6 12-13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <h2 className={styles.successTitle}>{state.mock ? `${title} (preview only)` : title}</h2>
      <div className={styles.successBody}>{children}</div>
      {state.reference && <p className={styles.reference}>Reference: {state.reference}</p>}
      <p>
        <Link href="/">Back to the homepage</Link>
      </p>
    </div>
  );
}

export function Failure({ state }: { state: Extract<FormState, { phase: "failed" }> }) {
  return (
    <FormBanner tone="error">
      {state.reason === "unavailable" ? (
        <>
          {t.forms.errors.unavailable}{" "}
          <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
        </>
      ) : (
        t.forms.errors.generic
      )}
    </FormBanner>
  );
}
