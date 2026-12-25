import { HomeDirectory } from "@/components/HomeDirectory";
import type { BlogPost } from "@/components/RecentBlogCards";
import { getHomeDirectorySections } from "@/lib/nav-registry";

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

const HOME_STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.wedodare.com/#organization",
      name: "WeDoDare",
      url: "https://www.wedodare.com",
      logo: {
        "@type": "ImageObject",
        url: "https://www.wedodare.com/logo-light.png",
      },
      email: "contact@wedodare.com",
      sameAs: ["https://github.com/ZzomB"],
      founder: {
        "@id": "https://www.wedodare.com/about#person",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://www.wedodare.com/#website",
      name: "WeDoDare",
      url: "https://www.wedodare.com",
      description:
        "Dare to Try. Record the Journey. Simple web apps, instant browser utilities, and stories.",
      inLanguage: ["en", "ko"],
      publisher: {
        "@id": "https://www.wedodare.com/#organization",
      },
    },
  ],
};

export default async function Home() {
  const recentPosts = await getRecentPosts();
  const directorySections = getHomeDirectorySections();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_STRUCTURED_DATA) }}
      />
      <HomeDirectory sections={directorySections} recentPosts={recentPosts} />
    </>
  );
}
