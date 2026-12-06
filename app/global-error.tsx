"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", background: "#f8f6f1", color: "#1d1d1b", padding: "4rem 1.5rem" }}>
        <h1 style={{ fontWeight: 500 }}>Numera.com is having a problem.</h1>
        <p>Reload the page or come back in a few minutes.</p>
        <button
          type="button"
          onClick={reset}
          style={{ marginTop: 16, padding: "12px 20px", borderRadius: 10, border: 0, background: "#1d1d1b", color: "#f8f6f1" }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
