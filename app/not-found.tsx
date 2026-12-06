import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container" style={{ display: "grid", gap: "1.5rem", justifyItems: "start" }}>
        <h1 className="display-2">This page isn&apos;t here.</h1>
        <p className="lead">The link may be old, or the address may have a typo.</p>
        <div className="btn-row">
          <Link href="/" className="btn">
            Go to the homepage
          </Link>
          <Link href="/contact" className="btn btn--secondary">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
