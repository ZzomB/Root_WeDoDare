"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BookOpen } from "lucide-react";
import type { RootLang } from "@/components/RootLangProvider";

export interface BlogPost {
  id: string;
  title: string;
  description: string;
  slug: string;
  date?: string;
  coverImage?: string;
  tags?: string[];
}

interface RecentBlogCardsProps {
  posts: BlogPost[];
  lang?: RootLang;
}

export function RecentBlogCards({
  posts,
}: RecentBlogCardsProps) {
  const [loadingSlug, setLoadingSlug] = useState<string | null>(null);
  const [showTopBar, setShowTopBar] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handlePageShow = () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      setLoadingSlug(null);
      setShowTopBar(false);
    };

    window.addEventListener("pageshow", handlePageShow);
    return () => {
      window.removeEventListener("pageshow", handlePageShow);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCardClick = (slug: string) => {
    setLoadingSlug(slug);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setShowTopBar(true);
    }, 200);
  };

  return (
    <>
      {showTopBar && (
        <div
          className="bg-primary/15 pointer-events-none fixed top-[var(--header-height)] right-0 left-0 z-50 h-0.5 overflow-hidden"
          aria-hidden="true"
        >
          <div className="nav-loading-bar bg-primary h-full w-1/3 rounded-full" />
        </div>
      )}
      <div className="divide-y divide-border/70">
        {posts.map((post, index) => (
          <a
            key={post.id}
            href={`/blog/${post.slug}`}
            onClick={() => handleCardClick(post.slug)}
            className={`group post-row-wash -mx-3 flex flex-row items-center justify-between gap-5 px-3 py-5 transition-opacity duration-150 first:pt-2 last:pb-2 sm:gap-7 ${
              loadingSlug === post.slug ? "pointer-events-none opacity-55" : ""
            }`}
          >
            {/* Left: Post text aligned cleanly on the left axis */}
            <div className="min-w-0 flex-1 flex flex-col justify-center gap-1.5">
              {(post.date || (post.tags && post.tags.length > 0)) && (
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs font-mono text-muted-foreground/80">
                  {post.date && <span>{post.date}</span>}
                  {post.date && post.tags && post.tags.length > 0 && (
                    <span className="text-muted-foreground/40" aria-hidden="true">
                      ·
                    </span>
                  )}
                  {post.tags && post.tags.length > 0 && (
                    <span className="truncate">
                      {post.tags.slice(0, 2).join(" · ")}
                    </span>
                  )}
                </div>
              )}

              <h3 className="font-semibold text-sm sm:text-base leading-snug text-foreground line-clamp-2">
                <span className="title-underline-slide">{post.title}</span>
              </h3>

              {post.description && (
                <p className="text-xs sm:text-sm text-muted-foreground line-clamp-1 sm:line-clamp-2 leading-relaxed">
                  {post.description}
                </p>
              )}
            </div>

            {/* Right: Compact square thumbnail on mobile, 16:10 on md+ */}
            {post.coverImage ? (
              <div className="relative w-20 h-20 md:w-44 md:h-auto md:aspect-[16/10] shrink-0 rounded-lg overflow-hidden bg-muted/40">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 80px, 176px"
                  loading={index === 0 ? "eager" : undefined}
                  unoptimized
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="relative w-20 h-20 md:w-44 md:h-auto md:aspect-[16/10] shrink-0 rounded-lg overflow-hidden bg-muted/40 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-muted-foreground/50" />
              </div>
            )}
          </a>
        ))}
      </div>
    </>
  );
}
