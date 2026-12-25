import { NextResponse } from "next/server";
import { getSitemapFunctionEntries, SITE_ORIGIN } from "@/lib/nav-registry";

export const revalidate = 600;

interface SitemapEntry {
  loc: string;
  lastmod?: string;
  changefreq?: string;
  priority?: string;
}

const ROOT_ENTRIES: SitemapEntry[] = [
  {
    loc: SITE_ORIGIN,
    lastmod: "2026-12-25",
    changefreq: "daily",
    priority: "1.0",
  },
  {
    loc: `${SITE_ORIGIN}/about`,
    lastmod: "2026-12-25",
    changefreq: "monthly",
    priority: "0.6",
  },
  {
    loc: `${SITE_ORIGIN}/privacy`,
    lastmod: "2026-12-25",
    changefreq: "monthly",
    priority: "0.4",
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
    if (!loc || !loc.startsWith(SITE_ORIGIN)) continue;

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
      cache: "no-store",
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
    if ((err as { digest?: string })?.digest === "DYNAMIC_SERVER_USAGE") {
      throw err;
    }
    console.error(`Error fetching sub-sitemap: ${url}`, err);
    return [];
  }
}

export async function GET() {
  const subResults = await Promise.all(SUB_SITEMAPS.map(fetchSubSitemap));
  const functionEntries = getSitemapFunctionEntries();

  const seen = new Set<string>();
  const allEntries: SitemapEntry[] = [];

  for (const entry of [...ROOT_ENTRIES, ...functionEntries, ...subResults.flat()]) {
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
      "Cache-Control": "public, s-maxage=600, stale-while-revalidate=600",
    },
  });
}
