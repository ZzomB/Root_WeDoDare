import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ChevronRight,
  Code,
  FileText,
  Globe,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  Link as LinkIcon,
  Sparkles,
  Terminal,
  Wand2,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { RecentBlogCards, type BlogPost } from "@/components/RecentBlogCards";
import { getHomeFunctionItems } from "@/lib/nav-registry";

const ICON_MAP: Record<string, LucideIcon> = {
  sparkles: Sparkles,
  link: LinkIcon,
  image: ImageIcon,
  "file-text": FileText,
  wrench: Wrench,
  code: Code,
  calculator: Calculator,
  globe: Globe,
  terminal: Terminal,
  layers: Layers,
  "book-open": BookOpen,
  wand: Wand2,
  "layout-grid": LayoutGrid,
};

async function getRecentPosts(): Promise<BlogPost[]> {
  try {
    // 1시간 캐시(ISR)로 블로그 API 호출
    const apiUrl =
      process.env.BLOG_API_URL ||
      "https://blog-wedodare.vercel.app/blog/api/posts?pageSize=3&sort=latest";
    const res = await fetch(apiUrl, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return [];
    }

    const data = await res.json();
    const posts: BlogPost[] = data.posts || [];
    // 혹시 모를 noindex 태그 글 필터링 보장
    return posts.filter((p) => !p.tags?.includes("noindex")).slice(0, 3);
  } catch (err) {
    console.error("Failed to fetch recent blog posts:", err);
    return [];
  }
}

export default async function Home() {
  const recentPosts = await getRecentPosts();
  const homeFunctions = getHomeFunctionItems();

  return (
    <div className="relative flex flex-col flex-1 items-center justify-center overflow-hidden py-20 px-4">
      {/* Background ambient glowing mesh blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] rounded-full bg-primary/20 blur-[100px] animate-pulse duration-[6000ms]" />
        <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] rounded-full bg-emerald-500/10 blur-[120px] animate-pulse duration-[8000ms]" />
      </div>

      {/* Main Container */}
      <div className="w-full max-w-4xl flex flex-col items-center text-center space-y-12 z-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        {/* Hero Section */}
        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-widest uppercase bg-gradient-to-r from-foreground via-primary to-emerald-500 bg-clip-text text-transparent drop-shadow-sm select-none">
            WeDoDare
          </h1>
          <p className="max-w-2xl mx-auto text-base md:text-xl text-muted-foreground font-light leading-relaxed">
            우리는 도전을 기록하고, 아이디어를 실현하며, 함께 성장합니다.
            <br />더 나은 사용자 경험과 지속 가능한 기술 생태계를 구축합니다.
          </p>
        </div>

        {/* Card Links Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
          {/* Blog Card */}
          <Link
            href="/blog"
            className="group relative flex flex-col justify-between p-6 rounded-2xl border border-border bg-card/40 backdrop-blur-md hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(var(--primary),0.15)] overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full group-hover:bg-primary/10 transition-all duration-300" />
            <div className="space-y-4 text-left">
              <div className="inline-flex p-3 rounded-xl bg-primary/10 text-primary">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                  Wedodare Blog
                </h3>
                <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                  여행, 운동, 일상 등 삶의 다양한 분야에서 시도한 도전과 경험들을 기록하고 나누는 블로그입니다.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-primary mt-6 group-hover:translate-x-1 transition-transform">
              <span>블로그 탐색하기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          {/* Dynamic Web Function Cards (from public/nav-config.json) */}
          {homeFunctions.map((item) => {
            const Icon = ICON_MAP[item.card.icon] ?? Wrench;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group relative flex flex-col justify-between p-6 rounded-2xl border border-border bg-card/40 backdrop-blur-md hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(var(--primary),0.15)] overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full group-hover:bg-primary/10 transition-all duration-300" />
                <div className="space-y-4 text-left">
                  <div className="inline-flex p-3 rounded-xl bg-primary/10 text-primary">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                      {item.card.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                      {item.card.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-primary mt-6 group-hover:translate-x-1 transition-transform">
                  <span>{item.card.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Recent Blog Posts Section */}
        {recentPosts.length > 0 && (
          <div className="w-full max-w-4xl pt-8 space-y-6 text-left animate-in fade-in slide-in-from-bottom-6 duration-700">
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <div className="space-y-1">
                <span className="text-xs font-semibold tracking-wider uppercase text-primary font-mono">
                  LATEST STORIES
                </span>
                <h2 className="text-2xl font-bold tracking-tight">최신 블로그 글</h2>
              </div>
              <Link
                href="/blog"
                className="group inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                <span>전체 글 보기</span>
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <RecentBlogCards posts={recentPosts} />
          </div>
        )}

        {/* Extra minimal details footer */}
        <div className="text-xs text-muted-foreground/60 font-mono tracking-wide pt-8">
          © {new Date().getFullYear()} Wedodare. All rights reserved.
        </div>
      </div>
    </div>
  );
}
