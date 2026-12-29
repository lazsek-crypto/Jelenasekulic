"use client";

import { useEffect, useState } from "react";

export function CopyEmail({ email, label, copiedLabel }: { email: string; label: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2400);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Without clipboard access the mail link next to this button still works.
      window.location.href = `mailto:${email}`;
    }
  };

  // Both labels share one cell, so the button keeps its width.
  return (
    <button type="button" onClick={copy} className="btn border border-current">
      <span className="grid" aria-live="polite">
        <span className={`col-start-1 row-start-1 transition duration-500 ease-luxe ${copied ? "invisible -translate-y-2 opacity-0" : ""}`}>{label}</span>
        <span className={`col-start-1 row-start-1 transition duration-500 ease-luxe ${copied ? "" : "invisible translate-y-2 opacity-0"}`}>{copiedLabel} ✓</span>
      </span>
    </button>
  );
}
