"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";

interface CopyEmailRowProps {
  email: string;
  labelDefault: string;
  labelCopied: string;
}

export function CopyEmailRow({
  email,
  labelDefault,
  labelCopied,
}: CopyEmailRowProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback if clipboard API is unavailable
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={copied ? labelCopied : email}
      className="w-full py-2.5 px-2.5 -mx-2.5 rounded-xl flex items-center gap-3 text-left hover:bg-muted/50 transition-colors group cursor-pointer"
    >
      <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
        <Mail className="w-4 h-4" />
      </div>
      <div className="min-w-0 flex-1">
        <div
          className={
            copied
              ? "text-xs font-medium text-primary transition-colors"
              : "text-xs text-muted-foreground transition-colors"
          }
        >
          {copied ? labelCopied : labelDefault}
        </div>
        <div className="inline-flex items-center gap-1.5 max-w-full text-sm font-medium text-foreground group-hover:text-primary transition-colors">
          <span className="truncate">{email}</span>
          {copied ? (
            <Check className="w-3.5 h-3.5 text-primary shrink-0" />
          ) : (
            <Copy className="w-3.5 h-3.5 text-muted-foreground/55 group-hover:text-primary shrink-0 transition-colors" />
          )}
        </div>
      </div>
    </button>
  );
}
