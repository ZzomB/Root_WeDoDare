"use client";

import { Globe } from "lucide-react";
import { useRootLang, type RootLang } from "@/components/RootLangProvider";

interface PageLangSwitcherProps {
  lang?: RootLang;
  compact?: boolean;
}

export function PageLangSwitcher({
  lang: controlledLang,
  compact = false,
}: PageLangSwitcherProps) {
  const { lang: contextLang, setLang } = useRootLang();
  const activeLang = controlledLang ?? contextLang;

  return (
    <div
      className={`inline-flex items-center gap-2 tracking-wide uppercase select-none ${
        compact ? "text-xs sm:text-sm" : "text-[15px]"
      }`}
      role="group"
      aria-label="Language"
    >
      <Globe
        className={`${compact ? "w-3.5 h-3.5" : "w-4 h-4"} text-muted-foreground/80 shrink-0`}
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <div className="inline-flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setLang("en")}
          aria-pressed={activeLang === "en"}
          className={
            activeLang === "en"
              ? "px-1 py-0.5 text-foreground font-bold underline underline-offset-[6px] decoration-2 decoration-primary cursor-pointer"
              : "px-1 py-0.5 text-muted-foreground/75 font-semibold hover:text-foreground transition-colors cursor-pointer"
          }
        >
          EN
        </button>
        <span className="text-muted-foreground/35 font-normal" aria-hidden="true">
          /
        </span>
        <button
          type="button"
          onClick={() => setLang("ko")}
          aria-pressed={activeLang === "ko"}
          className={
            activeLang === "ko"
              ? "px-1 py-0.5 text-foreground font-bold underline underline-offset-[6px] decoration-2 decoration-primary cursor-pointer"
              : "px-1 py-0.5 text-muted-foreground/75 font-semibold hover:text-foreground transition-colors cursor-pointer"
          }
        >
          KO
        </button>
      </div>
    </div>
  );
}
