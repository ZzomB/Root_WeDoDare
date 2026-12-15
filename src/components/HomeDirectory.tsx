"use client";

import { useState } from "react";
import { ChevronRight, Globe } from "lucide-react";
import { PageLangSwitcher } from "@/components/PageLangSwitcher";
import { RecentBlogCards, type BlogPost } from "@/components/RecentBlogCards";
import { useRootLang, type RootLang } from "@/components/RootLangProvider";
import type { DirectoryItem, DirectorySection } from "@/lib/nav-registry";

interface HomeDirectoryProps {
  sections: DirectorySection[];
  recentPosts: BlogPost[];
}

function DirectoryRow({
  item,
  lang,
}: {
  item: DirectoryItem;
  lang: RootLang;
}) {
  const [iconFailed, setIconFailed] = useState(false);

  return (
    <li>
      <a
        href={item.href}
        target={item.external ? "_blank" : undefined}
        rel={item.external ? "noopener noreferrer" : undefined}
        className="group flex items-center gap-3 rounded-lg px-2.5 py-2 -mx-2.5 transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="w-5 h-5 shrink-0 flex items-center justify-center rounded-[4px] overflow-hidden">
          {!iconFailed ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.iconUrl}
              alt=""
              width={20}
              height={20}
              loading="lazy"
              decoding="async"
              onError={() => setIconFailed(true)}
              className="w-5 h-5 object-contain"
            />
          ) : (
            <Globe
              className="w-4 h-4 text-muted-foreground/70"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          )}
        </span>

        <span className="min-w-0 flex-1 flex items-baseline gap-2.5 overflow-hidden">
          <span className="text-sm font-semibold text-foreground whitespace-nowrap shrink-0 group-hover:text-primary transition-colors">
            {item.title}
          </span>
          <span className="text-xs text-muted-foreground/80 whitespace-nowrap truncate">
            {item.summary[lang]}
          </span>
        </span>

        <ChevronRight
          className="w-4 h-4 shrink-0 text-muted-foreground/40 group-hover:text-foreground group-hover:translate-x-0.5 transition-all"
          aria-hidden="true"
        />
      </a>
    </li>
  );
}

export function HomeDirectory({ sections, recentPosts }: HomeDirectoryProps) {
  const { lang } = useRootLang();
  const isEn = lang === "en";

  return (
    <div className="relative flex-1 overflow-hidden">
      {/* Subtle ambient background glow blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 left-[8%] w-[280px] h-[280px] rounded-full bg-emerald-500/[0.06] dark:bg-emerald-500/[0.07] blur-[110px]" />
        <div className="absolute bottom-[12%] right-[6%] w-[320px] h-[320px] rounded-full bg-emerald-500/[0.04] dark:bg-emerald-500/[0.05] blur-[120px]" />
      </div>

      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-16 pb-12 md:pt-20 md:pb-16 space-y-12">
        {/* Slim Hero + Language Switcher */}
        <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground select-none">
              WeDoDare
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {isEn
                ? "Simple web apps and instant utilities, right in your browser."
                : "브라우저에서 바로 쓰는 실용 웹 앱과 경량 유틸리티."}
            </p>
          </div>
          <div className="shrink-0 sm:pb-0.5">
            <PageLangSwitcher compact />
          </div>
        </header>

        {/* 2-Column Minimal Directory (Borderless Editorial Hairline) */}
        <section
          aria-label={isEn ? "Web Directory" : "웹 디렉토리"}
          className="pt-10 md:pt-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-start"
        >
          {sections.map((section) => (
            <div
              key={section.slug}
              className="border-t border-border pt-4"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-base font-bold tracking-tight text-foreground">
                  {section.meta[lang]}
                </h2>
                {section.meta.subtitle && (
                  <p className="text-xs text-muted-foreground text-right">
                    {section.meta.subtitle[lang]}
                  </p>
                )}
              </div>

              <ul className="mt-3.5 space-y-0.5">
                {section.items.map((item) => (
                  <DirectoryRow key={item.href} item={item} lang={lang} />
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Bottom Blog Section: 1.5x spacing (~108px) + subtle fade-out center hairline */}
        {recentPosts.length > 0 && (
          <section className="pt-1">
            <div
              aria-hidden="true"
              className="h-px w-full bg-gradient-to-r from-transparent via-border/40 to-transparent mb-14"
            />

            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h2 className="flex items-baseline gap-2.5">
                  <span className="text-base sm:text-lg font-extrabold tracking-[0.06em] uppercase text-foreground">
                    LATEST STORIES
                  </span>
                  <span className="text-muted-foreground/40 font-mono" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-xs sm:text-sm font-mono font-normal tracking-normal text-muted-foreground">
                    {isEn ? "Korean Blog" : "최신 글"}
                  </span>
                </h2>

                <a
                  href="/blog"
                  className="group inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors shrink-0"
                >
                  <span>{isEn ? "View all posts" : "전체 글 보기"}</span>
                  <ChevronRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <RecentBlogCards posts={recentPosts} lang={lang} />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
