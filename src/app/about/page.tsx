import type { Metadata } from "next";
import AboutContentClient from "@/components/AboutContent";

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
    title: "About - WeDoDare",
    description:
      "About WeDoDare — blog, web utilities, standalone browser apps, and contact information.",
    images: ["https://www.wedodare.com/opengraph-image"],
  },
};

const ABOUT_STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://www.wedodare.com/about#webpage",
      url: "https://www.wedodare.com/about",
      name: "About - WeDoDare",
      description:
        "About WeDoDare — stories of everyday challenges, practical browser utilities, and standalone web apps, plus contact information.",
      isPartOf: {
        "@id": "https://www.wedodare.com/#website",
      },
      about: {
        "@id": "https://www.wedodare.com/#organization",
      },
      mainEntity: {
        "@id": "https://www.wedodare.com/about#person",
      },
    },
    {
      "@type": "Person",
      "@id": "https://www.wedodare.com/about#person",
      name: "Joo",
      url: "https://www.wedodare.com/about",
      email: "contact@wedodare.com",
      sameAs: ["https://github.com/ZzomB"],
    },
    {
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
          name: "About",
          item: "https://www.wedodare.com/about",
        },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ABOUT_STRUCTURED_DATA),
        }}
      />
      <AboutContentClient />
    </>
  );
}
