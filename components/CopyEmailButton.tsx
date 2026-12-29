"use client";

import { useState } from "react";

export default function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="btn-secondary cursor-pointer"
      aria-live="polite"
    >
      <span>{copied ? "Copied to clipboard" : "Copy email"}</span>
      <span className="mono text-[11px] text-[var(--blue)]" aria-hidden="true">
        {copied ? "✓" : "⎘"}
      </span>
    </button>
  );
}
