import type { Metadata } from "next";
import PrivacyContentClient from "@/components/PrivacyContent";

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
    images: [
      {
        url: "https://www.wedodare.com/opengraph-image",
        width: 1200,
        height: 630,
        alt: "WeDoDare",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy - WeDoDare",
    description:
      "Privacy Policy and cookie/advertising disclosure for WeDoDare (www.wedodare.com).",
    images: ["https://www.wedodare.com/opengraph-image"],
  },
};

const PRIVACY_STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "WeDoDare",
      item: "https://www.wedodare.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Privacy Policy",
      item: "https://www.wedodare.com/privacy",
    },
  ],
};

export default function PrivacyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(PRIVACY_STRUCTURED_DATA),
        }}
      />
      <PrivacyContentClient />
    </>
  );
}
