"use client";

import { Component, type ReactNode } from "react";

/**
 * Error boundary for interactive demos: if a demo fails, the rest of the
 * page keeps working and a quiet fallback is shown instead.
 */
export class DemoBoundary extends Component<{ children: ReactNode; fallback?: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    if (process.env.NODE_ENV !== "production") console.error("Demo failed", error);
  }

  render() {
    if (this.state.failed) {
      return (
        this.props.fallback ?? (
          <p style={{ padding: "1.5rem", color: "var(--text-2)", fontSize: "var(--fs-small)" }}>
            This preview couldn't load. Reload the page to try again.
          </p>
        )
      );
    }
    return this.props.children;
  }
}
