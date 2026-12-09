import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "@mrjbk77/wedodare-header/style.css";
import {
  WedodareHeader,
  WedodareFooter,
  WedodareScripts,
} from "@mrjbk77/wedodare-header";
import { ThemeProvider } from "@/components/ThemeProvider";
import navConfig from "../../public/nav-config.json";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.wedodare.com"),
  title: "WeDoDare",
  description: "도전하고 기록하다 - WeDoDare",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "WeDoDare",
    description: "도전하고 기록하다 - WeDoDare",
    url: "https://www.wedodare.com",
    siteName: "WeDoDare",
    type: "website",
    locale: "ko_KR",
  },
  twitter: {
    card: "summary_large_image",
    title: "WeDoDare",
    description: "도전하고 기록하다 - WeDoDare",
  },
  other: {
    "google-adsense-account": "ca-pub-9849199172217987",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
        <WedodareScripts activePath="/" navConfig={navConfig} />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
        >
          <WedodareHeader activePath="/" lang="ko" navConfig={navConfig} />
          <main className="flex-grow flex flex-col">
            {children}
          </main>
          <WedodareFooter lang="ko" />
        </ThemeProvider>
      </body>
    </html>
  );
}
