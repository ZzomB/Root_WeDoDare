import Link from "next/link";

interface PageLangSwitcherProps {
  basePath: string;
  lang: "ko" | "en";
}

export function PageLangSwitcher({ basePath, lang }: PageLangSwitcherProps) {
  return (
    <div
      className="inline-flex items-center gap-2 text-xs font-mono tracking-wider uppercase select-none"
      aria-label="Language"
    >
      <Link
        href={`${basePath}?lang=en`}
        replace
        scroll={false}
        aria-current={lang === "en" ? "page" : undefined}
        className={
          lang === "en"
            ? "text-foreground font-semibold underline underline-offset-4 decoration-primary/70"
            : "text-muted-foreground hover:text-foreground transition-colors"
        }
      >
        EN
      </Link>
      <span className="text-muted-foreground/35" aria-hidden="true">
        /
      </span>
      <Link
        href={basePath}
        replace
        scroll={false}
        aria-current={lang === "ko" ? "page" : undefined}
        className={
          lang === "ko"
            ? "text-foreground font-semibold underline underline-offset-4 decoration-primary/70"
            : "text-muted-foreground hover:text-foreground transition-colors"
        }
      >
        KO
      </Link>
    </div>
  );
}
