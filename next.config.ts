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
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), geolocation=()" },
        ],
      },
      {
        source: "/nav-config.json",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Cache-Control", value: "public, s-maxage=3600, stale-while-revalidate=86400" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Legacy /function/* -> /apps/* permanent redirects (301)
      // Sunset review: 2027-03-10 (verify zero Search Console traffic before removal)
      {
        source: "/function/ShhTimer",
        destination: "/apps/ShhTimer",
        permanent: true,
      },
      {
        source: "/function/ShhTimer/:path*",
        destination: "/apps/ShhTimer/:path*",
        permanent: true,
      },
      // Sunset review: 2027-06-10 (verify zero Search Console traffic before removal)
      {
        source: "/function/ImageRandomPresentation",
        destination: "/apps/ImageRandomPresentation",
        permanent: true,
      },
      {
        source: "/function/ImageRandomPresentation/:path*",
        destination: "/apps/ImageRandomPresentation/:path*",
        permanent: true,
      },
      // Legacy /blog/about -> /about permanent redirect (301)
      // Sunset review: 2027-06-10 (verify zero Search Console traffic before removal)
      {
        source: "/blog/about",
        destination: "/about",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      // 1. Blog (/blog)
      {
        source: "/blog",
        destination: "https://blog-wedodare.vercel.app/blog",
      },
      {
        source: "/blog/:path*",
        destination: "https://blog-wedodare.vercel.app/blog/:path*",
      },
      // 2. External Products & Integrations (/product/*)
      {
        source: "/product/capture-billing",
        destination: "https://billing-page-capture-to-question.vercel.app/product/capture-billing",
      },
      {
        source: "/product/capture-billing/:path*",
        destination: "https://billing-page-capture-to-question.vercel.app/product/capture-billing/:path*",
      },
      {
        source: "/product/howfarfrom-billing",
        destination: "https://how-far-from-two.vercel.app/product/howfarfrom-billing",
      },
      {
        source: "/product/howfarfrom-billing/:path*",
        destination: "https://how-far-from-two.vercel.app/product/howfarfrom-billing/:path*",
      },
      // 3. Web Functions — Services & Utilities (/function/*)
      {
        source: "/function/G2Thumbnail",
        destination: "https://g2thumbnail.vercel.app/function/G2Thumbnail",
      },
      {
        source: "/function/G2Thumbnail/:path*",
        destination: "https://g2thumbnail.vercel.app/function/G2Thumbnail/:path*",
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
        source: "/function/PdfInkFill",
        destination: "https://pdfinkfill.vercel.app/function/PdfInkFill",
      },
      {
        source: "/function/PdfInkFill/:path*",
        destination: "https://pdfinkfill.vercel.app/function/PdfInkFill/:path*",
      },
      {
        source: "/function/OnceMemo",
        destination: "https://oncememo.vercel.app/function/OnceMemo",
      },
      {
        source: "/function/OnceMemo/:path*",
        destination: "https://oncememo.vercel.app/function/OnceMemo/:path*",
      },
      // 4. Standalone Web Apps (/apps/*)
      {
        source: "/apps/ImageRandomPresentation",
        destination: "https://imagerandompresentation.vercel.app/apps/ImageRandomPresentation",
      },
      {
        source: "/apps/ImageRandomPresentation/:path*",
        destination: "https://imagerandompresentation.vercel.app/apps/ImageRandomPresentation/:path*",
      },
      {
        source: "/apps/ShhTimer",
        destination: "https://shhtimer.vercel.app/apps/ShhTimer",
      },
      {
        source: "/apps/ShhTimer/:path*",
        destination: "https://shhtimer.vercel.app/apps/ShhTimer/:path*",
      },
      {
        source: "/apps/SlowPin",
        destination: "https://slowpin.vercel.app/apps/SlowPin",
      },
      {
        source: "/apps/SlowPin/:path*",
        destination: "https://slowpin.vercel.app/apps/SlowPin/:path*",
      },
      {
        source: "/apps/PitchInk",
        destination: "https://pitchink.vercel.app/apps/PitchInk",
      },
      {
        source: "/apps/PitchInk/:path*",
        destination: "https://pitchink.vercel.app/apps/PitchInk/:path*",
      },
    ];
  },
};

export default nextConfig;
