"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="section">
      <div className="container" style={{ display: "grid", gap: "1.5rem", justifyItems: "start" }}>
        <h1 className="display-2">This page didn&apos;t load.</h1>
        <p className="lead">Try again. If it keeps happening, the rest of the site is still available.</p>
        <div className="btn-row">
          <button type="button" className="btn" onClick={reset}>
            Try again
          </button>
          <Link href="/" className="btn btn--secondary">
            Go to the homepage
          </Link>
        </div>
      </div>
    </section>
  );
}
