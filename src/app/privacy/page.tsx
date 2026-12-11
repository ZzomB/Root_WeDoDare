import { Suspense } from "react";
import type { Metadata } from "next";
import PrivacyContentClient, { PrivacyContentView } from "@/components/PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy - WeDoDare",
  description:
    "Privacy Policy, cookie & advertising disclosure (Google AdSense, Google Tag Manager), client-side processing notice, and tool disclaimer for WeDoDare.",
  alternates: {
    canonical: "https://www.wedodare.com/privacy",
  },
  openGraph: {
    title: "Privacy Policy - WeDoDare",
    description:
      "Privacy Policy and cookie/advertising disclosure for WeDoDare (www.wedodare.com).",
    url: "https://www.wedodare.com/privacy",
    siteName: "WeDoDare",
    type: "website",
  },
};

export default function PrivacyPage() {
  return (
    <Suspense fallback={<PrivacyContentView lang="ko" />}>
      <PrivacyContentClient />
    </Suspense>
  );
}
