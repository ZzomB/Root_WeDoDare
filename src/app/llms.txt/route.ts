import { NextResponse } from "next/server";
import { getHomeDirectorySections, SITE_ORIGIN } from "@/lib/nav-registry";

export const revalidate = 3600;

interface BlogApiPost {
  slug: string;
  title: string;
  description?: string;
  tags?: string[];
}

async function getRecentBlogPosts(): Promise<BlogApiPost[]> {
  try {
    const apiUrl =
      process.env.BLOG_API_URL ||
      "https://blog-wedodare.vercel.app/blog/api/posts?pageSize=10&sort=latest";
    const res = await fetch(apiUrl, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) return [];
    const data = await res.json();
    const posts: BlogApiPost[] = data.posts || [];
    return posts.filter((p) => !p.tags?.includes("noindex")).slice(0, 10);
  } catch {
    return [];
  }
}

export async function GET() {
  const sections = getHomeDirectorySections();
  const recentPosts = await getRecentBlogPosts();

  const lines: string[] = [
    "# WeDoDare",
    "",
    "> Dare to Try. Record the Journey. Simple browser-first web apps, instant utilities, and a Korean personal blog covering travel, health, music, and technology.",
    "",
    `Canonical origin: ${SITE_ORIGIN}`,
    "",
  ];

  for (const section of sections) {
    lines.push(`## ${section.meta.en} (${section.meta.ko})`);
    if (section.meta.subtitle) {
      lines.push(`> ${section.meta.subtitle.en} — ${section.meta.subtitle.ko}`);
    }
    lines.push("");

    for (const item of section.items) {
      const url = item.href.startsWith("http")
        ? item.href
        : `${SITE_ORIGIN}${item.href}`;
      lines.push(
        `- [${item.title}](${url}): ${item.summary.en} (${item.summary.ko})`
      );
    }
    lines.push("");
  }

  lines.push("## Blog (블로그)");
  lines.push(
    `- [WeDoDare Blog](${SITE_ORIGIN}/blog): Personal essays and technical notes in Korean (여행, 의료, 음악, 개발 기록)`
  );
  for (const post of recentPosts) {
    const desc = post.description ? `: ${post.description}` : "";
    lines.push(`- [${post.title}](${SITE_ORIGIN}/blog/${post.slug})${desc}`);
  }
  lines.push("");

  lines.push("## Site Info");
  lines.push(
    `- [About WeDoDare](${SITE_ORIGIN}/about): Platform overview, operator info (Joo), and contact`
  );
  lines.push(
    `- [Privacy Policy](${SITE_ORIGIN}/privacy): Privacy, cookie, advertising, and client-side processing disclosures`
  );
  lines.push(`- [XML Sitemap](${SITE_ORIGIN}/sitemap.xml): Full index of site URLs`);
  lines.push("");

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
