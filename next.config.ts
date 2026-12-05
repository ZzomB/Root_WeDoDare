import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { hostname: "drive.google.com" },
      { hostname: "images.unsplash.com" },
      { hostname: "picsum.photos" },
      { hostname: "prod-files-secure.s3.us-west-2.amazonaws.com" },
    ],
  },
  async headers() {
    return [
      {
        source: "/nav-config.json",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Cache-Control", value: "public, s-maxage=3600, stale-while-revalidate=86400" },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/blog",
        destination: "https://blog-wedodare.vercel.app/blog",
      },
      {
        source: "/blog/:path*",
        destination: "https://blog-wedodare.vercel.app/blog/:path*",
      },
      {
        source: "/product/capture-billing",
        destination: "https://billing-page-capture-to-question.vercel.app/product/capture-billing",
      },
      {
        source: "/product/capture-billing/:path*",
        destination: "https://billing-page-capture-to-question.vercel.app/product/capture-billing/:path*",
      },
      {
        source: "/function/G2Thumbnail",
        destination: "https://g2thumbnail.vercel.app/function/G2Thumbnail",
      },
      {
        source: "/function/G2Thumbnail/:path*",
        destination: "https://g2thumbnail.vercel.app/function/G2Thumbnail/:path*",
      },
      {
        source: "/function/ImageRandomPresentation",
        destination: "https://imagerandompresentation.vercel.app/function/ImageRandomPresentation",
      },
      {
        source: "/function/ImageRandomPresentation/:path*",
        destination: "https://imagerandompresentation.vercel.app/function/ImageRandomPresentation/:path*",
      },
      {
        source: "/function/PromptArchive",
        destination: "https://promptarchive-wedodare.vercel.app/function/PromptArchive",
      },
      {
        source: "/function/PromptArchive/:path*",
        destination: "https://promptarchive-wedodare.vercel.app/function/PromptArchive/:path*",
      },
      {
        source: "/function/MarkdownWithFormulaRenderer",
        destination: "https://markdownwithformularenderer.vercel.app/function/MarkdownWithFormulaRenderer",
      },
      {
        source: "/function/MarkdownWithFormulaRenderer/:path*",
        destination: "https://markdownwithformularenderer.vercel.app/function/MarkdownWithFormulaRenderer/:path*",
      },
      {
        source: "/function/ShhTimer",
        destination: "https://shhtimer.vercel.app/function/ShhTimer",
      },
      {
        source: "/function/ShhTimer/:path*",
        destination: "https://shhtimer.vercel.app/function/ShhTimer/:path*",
      },
    ];
  },
};

export default nextConfig;
