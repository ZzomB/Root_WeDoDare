"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
  labelCopy: string;
  labelCopied: string;
}

export function CopyEmailButton({
  email,
  labelCopy,
  labelCopied,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard API is unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-background/60 px-2.5 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:border-border transition-colors shrink-0 cursor-pointer"
      aria-label={copied ? labelCopied : labelCopy}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-primary" />
          <span>{labelCopied}</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5" />
          <span>{labelCopy}</span>
        </>
      )}
    </button>
  );
}
