import Link from "next/link";
import { Globe } from "lucide-react";

interface PageLangSwitcherProps {
  basePath: string;
  lang: "ko" | "en";
}

export function PageLangSwitcher({ basePath, lang }: PageLangSwitcherProps) {
  return (
    <div
      className="inline-flex items-center gap-2 text-[15px] tracking-wide uppercase select-none"
      aria-label="Language"
    >
      <Globe
        className="w-4 h-4 text-muted-foreground/80 shrink-0"
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <div className="inline-flex items-center gap-1.5">
        <Link
          href={`${basePath}?lang=en`}
          replace
          scroll={false}
          aria-current={lang === "en" ? "page" : undefined}
          className={
            lang === "en"
              ? "px-1 py-0.5 text-foreground font-bold underline underline-offset-[6px] decoration-2 decoration-primary"
              : "px-1 py-0.5 text-muted-foreground/75 font-semibold hover:text-foreground transition-colors"
          }
        >
          EN
        </Link>
        <span className="text-muted-foreground/35 font-normal" aria-hidden="true">
          /
        </span>
        <Link
          href={basePath}
          replace
          scroll={false}
          aria-current={lang === "ko" ? "page" : undefined}
          className={
            lang === "ko"
              ? "px-1 py-0.5 text-foreground font-bold underline underline-offset-[6px] decoration-2 decoration-primary"
              : "px-1 py-0.5 text-muted-foreground/75 font-semibold hover:text-foreground transition-colors"
          }
        >
          KO
        </Link>
      </div>
    </div>
  );
}
