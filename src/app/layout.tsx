import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "@mrjbk77/wedodare-header/style.css";
import { WedodareScripts } from "@mrjbk77/wedodare-header";
import { ThemeProvider } from "@/components/ThemeProvider";
import { RootLangProvider } from "@/components/RootLangProvider";
import navConfig from "../../public/nav-config.json";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.wedodare.com"),
  title: "WeDoDare — Simple Web Apps, Browser Utilities & Blog",
  description:
    "Dare to Try. Record the Journey. Simple web apps, instant browser utilities, and stories.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "WeDoDare — Simple Web Apps, Browser Utilities & Blog",
    description:
      "Dare to Try. Record the Journey. Simple web apps, instant browser utilities, and stories.",
    url: "https://www.wedodare.com",
    siteName: "WeDoDare",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "WeDoDare — Dare to Try. Record the Journey.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WeDoDare — Simple Web Apps, Browser Utilities & Blog",
    description:
      "Dare to Try. Record the Journey. Simple web apps, instant browser utilities, and stories.",
    images: ["/opengraph-image.png"],
  },
  other: {
    "google-adsense-account": "ca-pub-9849199172217987",
    "naver-site-verification": "695589829a4d4ca9c2388aca1481f2b7f5590c66",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
        <WedodareScripts activePath="/" navConfig={navConfig} />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <RootLangProvider navConfig={navConfig}>{children}</RootLangProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
