import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Layers, Mail, User } from "lucide-react";
import { PageLangSwitcher } from "@/components/PageLangSwitcher";
import { CopyEmailButton } from "@/components/CopyEmailButton";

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

const CONTACT_EMAIL = "mrjbk77@gmail.com";
const GITHUB_URL = "https://github.com/ZzomB";

export default async function AboutPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const params = await searchParams;
  const lang: "ko" | "en" =
    params.lang?.toLowerCase().startsWith("en") ? "en" : "ko";
  const isEn = lang === "en";

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-14 md:py-20 space-y-12">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs font-mono uppercase tracking-widest text-primary">
          About
        </span>
        <PageLangSwitcher basePath="/about" lang={lang} />
      </div>

      {/* Hero Intro */}
      <section className="space-y-4">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
          WeDoDare
        </h1>
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-light">
          {isEn
            ? "WeDoDare is a web platform dedicated to recording everyday challenges and building lightweight, practical browser tools."
            : "WeDoDare는 일상의 작은 도전을 기록하고, 아이디어를 가볍고 실용적인 웹 도구로 구현하는 공간입니다."}
        </p>
        <p className="text-sm md:text-base text-muted-foreground/90 leading-relaxed">
          {isEn
            ? "From personal essays on travel, medicine, music, and technology to zero-friction web utilities that run directly in your browser without accounts or clutter, everything on WeDoDare is built to be simple, fast, and genuinely useful."
            : "여행·의료·음악·기술 등 다양한 분야의 경험과 배움을 나누는 블로그부터, 별도 회원가입이나 복잡한 절차 없이 브라우저에서 바로 동작하는 웹 유틸리티와 독립형 웹 앱까지 — 단순하고 빠르며 실제로 쓰임이 있는 웹 경험을 지향합니다."}
        </p>
      </section>

      {/* What's on WeDoDare */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          href="/blog"
          className="group rounded-2xl border border-border/70 bg-card/40 p-5 hover:border-primary/40 transition-colors space-y-2.5"
        >
          <div className="flex items-center justify-between text-primary">
            <BookOpen className="w-5 h-5" />
            <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
          <h2 className="text-base font-semibold text-foreground">
            {isEn ? "WeDoDare Blog" : "WeDoDare 블로그"}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {isEn
              ? "Notes and reflections across travel, health, music, software, and personal experiments."
              : "여행, 의료, 음악, 개발 등 경계를 두지 않고 시도한 도전과 배움의 기록을 나눕니다."}
          </p>
        </Link>

        <Link
          href="/"
          className="group rounded-2xl border border-border/70 bg-card/40 p-5 hover:border-primary/40 transition-colors space-y-2.5"
        >
          <div className="flex items-center justify-between text-primary">
            <Layers className="w-5 h-5" />
            <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
          <h2 className="text-base font-semibold text-foreground">
            {isEn ? "Web Functions & Apps" : "웹 기능 & 웹 앱"}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {isEn
              ? "Free browser-first utilities and interactive apps including G2Thumbnail, PromptArchive, ShhTimer, and SlowPin."
              : "G2Thumbnail, PromptArchive, ShhTimer, SlowPin 등 브라우저에서 즉시 사용할 수 있는 무료 웹 도구와 앱을 제공합니다."}
          </p>
        </Link>
      </section>

      {/* Operator & Contact */}
      <section
        id="contact"
        className="scroll-mt-24 rounded-2xl border border-border/70 bg-card/40 p-6 md:p-8 space-y-6"
      >
        <div className="space-y-1.5">
          <h2 className="text-lg font-bold tracking-tight text-foreground">
            {isEn ? "Info & Contact" : "운영 정보 및 문의"}
          </h2>
          <p className="text-sm text-muted-foreground">
            {isEn
              ? "For feedback, bug reports, or general inquiries, please reach out by email."
              : "서비스 피드백, 버그 제보, 기타 문의 사항은 아래 이메일로 연락해 주세요."}
          </p>
        </div>

        <div className="divide-y divide-border/60 border-t border-border/60">
          {/* Operator */}
          <div className="py-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                <User className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-muted-foreground">
                  {isEn ? "Operator" : "운영자"}
                </div>
                <div className="text-sm font-medium text-foreground">Joo</div>
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="py-4 flex items-center justify-between gap-4">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-center gap-3 min-w-0 group"
            >
              <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-muted-foreground">
                  {isEn ? "Email" : "이메일"}
                </div>
                <div className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">
                  {CONTACT_EMAIL}
                </div>
              </div>
            </a>
            <CopyEmailButton
              email={CONTACT_EMAIL}
              labelCopy={isEn ? "Copy" : "복사"}
              labelCopied={isEn ? "Copied" : "복사됨"}
            />
          </div>

          {/* GitHub */}
          <div className="py-4 flex items-center justify-between gap-4">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 min-w-0 group"
            >
              <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </div>
              <div className="min-w-0">
                <div className="text-xs text-muted-foreground">GitHub</div>
                <div className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">
                  github.com/ZzomB
                </div>
              </div>
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1 shrink-0"
            >
              <span>{isEn ? "Visit" : "열기"}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
