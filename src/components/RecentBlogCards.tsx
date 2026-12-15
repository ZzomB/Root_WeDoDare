"use client";

import { useState } from "react";
import Image from "next/image";
import { BookOpen, Loader2 } from "lucide-react";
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
  lang = "en",
}: RecentBlogCardsProps) {
  const [loadingSlug, setLoadingSlug] = useState<string | null>(null);
  const isEn = lang === "en";

  const handleCardClick = (slug: string) => {
    setLoadingSlug(slug);
  };

  return (
    <div className="divide-y divide-border/70">
      {posts.map((post, index) => (
        <a
          key={post.id}
          href={`/blog/${post.slug}`}
          onClick={() => handleCardClick(post.slug)}
          className={`group relative flex flex-row items-center justify-between gap-5 sm:gap-7 py-5 first:pt-2 last:pb-2 transition-colors ${
            loadingSlug === post.slug ? "pointer-events-none" : ""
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

            <h3 className="font-semibold text-sm sm:text-base leading-snug text-foreground line-clamp-2 group-hover:text-primary transition-colors">
              {post.title}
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
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ) : (
            <div className="relative w-20 h-20 md:w-44 md:h-auto md:aspect-[16/10] shrink-0 rounded-lg overflow-hidden bg-muted/40 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-muted-foreground/50" />
            </div>
          )}

          {/* Click loading indicator overlay */}
          {loadingSlug === post.slug && (
            <div className="absolute inset-0 z-50 flex items-center justify-center rounded-lg bg-background/85 backdrop-blur-sm transition-opacity duration-200">
              <div className="flex items-center gap-2">
                <Loader2 className="h-5 w-5 animate-spin text-primary" />
                <span className="text-xs font-medium text-foreground">
                  {isEn ? "Loading..." : "로딩 중..."}
                </span>
              </div>
            </div>
          )}
        </a>
      ))}
    </div>
  );
}
