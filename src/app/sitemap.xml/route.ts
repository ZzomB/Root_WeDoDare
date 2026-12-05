import { NextResponse } from "next/server";

export const revalidate = 3600;

interface SitemapEntry {
  loc: string;
  lastmod?: string;
  changefreq?: string;
  priority?: string;
}

const STATIC_ENTRIES: SitemapEntry[] = [
  {
    loc: "https://www.wedodare.com",
    changefreq: "daily",
    priority: "1.0",
  },
  {
    loc: "https://www.wedodare.com/function/G2Thumbnail",
    changefreq: "weekly",
    priority: "0.8",
  },
  {
    loc: "https://www.wedodare.com/function/ImageRandomPresentation",
    changefreq: "weekly",
    priority: "0.8",
  },
  {
    loc: "https://www.wedodare.com/function/PromptArchive",
    changefreq: "weekly",
    priority: "0.8",
  },
  {
    loc: "https://www.wedodare.com/function/MarkdownWithFormulaRenderer",
    changefreq: "weekly",
    priority: "0.8",
  },
];

const SUB_SITEMAPS = [
  "https://blog-wedodare.vercel.app/blog/sitemap.xml",
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function parseUrlsetEntries(xml: string): SitemapEntry[] {
  const entries: SitemapEntry[] = [];
  const urlBlocks = xml.match(/<url>[\s\S]*?<\/url>/g) || [];

  for (const block of urlBlocks) {
    const loc = block.match(/<loc>\s*([\s\S]*?)\s*<\/loc>/)?.[1]?.trim();
    if (!loc || !loc.startsWith("https://www.wedodare.com")) continue;

    const lastmod = block.match(/<lastmod>\s*([\s\S]*?)\s*<\/lastmod>/)?.[1]?.trim();
    const changefreq = block.match(/<changefreq>\s*([\s\S]*?)\s*<\/changefreq>/)?.[1]?.trim();
    const priority = block.match(/<priority>\s*([\s\S]*?)\s*<\/priority>/)?.[1]?.trim();

    entries.push({ loc, lastmod, changefreq, priority });
  }

  return entries;
}

async function fetchSubSitemap(url: string): Promise<SitemapEntry[]> {
  try {
    const res = await fetch(url, {
      next: { revalidate: 3600 },
      headers: { "x-wedodare-via": "www" },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error(`Failed to fetch sub-sitemap (${res.status}): ${url}`);
      return [];
    }
    const xml = await res.text();
    return parseUrlsetEntries(xml);
  } catch (err) {
    console.error(`Error fetching sub-sitemap: ${url}`, err);
    return [];
  }
}

export async function GET() {
  const subResults = await Promise.all(SUB_SITEMAPS.map(fetchSubSitemap));

  const seen = new Set<string>();
  const allEntries: SitemapEntry[] = [];

  for (const entry of [...STATIC_ENTRIES, ...subResults.flat()]) {
    if (seen.has(entry.loc)) continue;
    seen.add(entry.loc);
    allEntries.push(entry);
  }

  const urlNodes = allEntries
    .map((entry) => {
      const lines = [`  <url>`, `    <loc>${escapeXml(entry.loc)}</loc>`];
      if (entry.lastmod) lines.push(`    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`);
      if (entry.changefreq) lines.push(`    <changefreq>${escapeXml(entry.changefreq)}</changefreq>`);
      if (entry.priority) lines.push(`    <priority>${escapeXml(entry.priority)}</priority>`);
      lines.push(`  </url>`);
      return lines.join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlNodes}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
