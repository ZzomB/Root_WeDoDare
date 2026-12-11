import { Suspense } from "react";
import type { Metadata } from "next";
import AboutContentClient, { AboutContentView } from "@/components/AboutContent";

export const metadata: Metadata = {
  title: "About - WeDoDare",
  description:
    "About WeDoDare — stories of everyday challenges, practical browser utilities, and standalone web apps, plus contact information.",
  alternates: {
    canonical: "https://www.wedodare.com/about",
  },
  openGraph: {
    title: "About - WeDoDare",
    description:
      "About WeDoDare — blog, web utilities, standalone browser apps, and contact information.",
    url: "https://www.wedodare.com/about",
    siteName: "WeDoDare",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <Suspense fallback={<AboutContentView lang="ko" />}>
      <AboutContentClient />
    </Suspense>
  );
}
