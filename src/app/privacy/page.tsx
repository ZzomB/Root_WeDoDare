import type { Metadata } from "next";
import { PageLangSwitcher } from "@/components/PageLangSwitcher";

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

const EFFECTIVE_DATE_KO = "2026년 12월 9일";
const EFFECTIVE_DATE_EN = "December 9, 2026";
const CONTACT_EMAIL = "mrjbk77@gmail.com";

export default async function PrivacyPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const params = await searchParams;
  const lang: "ko" | "en" =
    params.lang?.toLowerCase().startsWith("en") ? "en" : "ko";
  const isEn = lang === "en";

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-14 md:py-20 space-y-10">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs font-mono uppercase tracking-widest text-primary">
          Privacy Policy
        </span>
        <PageLangSwitcher basePath="/privacy" lang={lang} />
      </div>

      {/* Title */}
      <header className="space-y-3 border-b border-border/60 pb-6">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
          {isEn ? "Privacy Policy" : "개인정보처리방침"}
        </h1>
        <p className="text-xs font-mono text-muted-foreground">
          {isEn
            ? `Last updated: ${EFFECTIVE_DATE_EN}`
            : `시행 및 최종 수정일: ${EFFECTIVE_DATE_KO}`}
        </p>
      </header>

      {/* Policy Body */}
      {isEn ? (
        <article className="space-y-8 text-sm md:text-[15px] leading-relaxed text-muted-foreground">
          <section className="space-y-2.5">
            <h2 className="text-base md:text-lg font-semibold text-foreground">
              1. Scope
            </h2>
            <p>
              This Privacy Policy explains how <strong className="text-foreground font-medium">WeDoDare</strong>{" "}
              (<code className="text-xs">www.wedodare.com</code>), including the blog
              (<code className="text-xs">/blog</code>), web functions
              (<code className="text-xs">/function/*</code>), web apps
              (<code className="text-xs">/apps/*</code>), and interactive pages
              (<code className="text-xs">/play/*</code>), handles information when you visit or use our services.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base md:text-lg font-semibold text-foreground">
              2. Client-Side Processing &amp; Browser Storage
            </h2>
            <p>
              WeDoDare does not require account registration and does not collect personally identifiable
              information directly on our servers.
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Web utilities and browser apps (such as G2Thumbnail, Markdown with Formula Renderer,
                ImageRandomPresentation, ShhTimer, and SlowPin) process user inputs, URLs, and local
                audio/video/image files directly within your browser. Such content is not uploaded to
                or stored on WeDoDare servers.
              </li>
              <li>
                Browser <code className="text-xs">localStorage</code> may be used solely to remember
                local preferences on your device (such as light/dark theme, timer presets, or saved
                playback pins). You can clear this data at any time through your browser settings.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base md:text-lg font-semibold text-foreground">
              3. Advertising &amp; Cookies (Google AdSense)
            </h2>
            <p>
              WeDoDare uses <strong className="text-foreground font-medium">Google AdSense</strong> to display
              advertisements.
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Third-party vendors, including Google, use cookies to serve ads based on your prior
                visits to WeDoDare or other websites.
              </li>
              <li>
                Google&apos;s use of advertising cookies enables it and its partners to serve ads to you
                based on your visit to this site and/or other sites on the Internet.
              </li>
              <li>
                You may opt out of personalized advertising at any time via{" "}
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
                >
                  Google Ads Settings
                </a>{" "}
                or manage third-party vendor cookies at{" "}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
                >
                  www.aboutads.info
                </a>
                .
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base md:text-lg font-semibold text-foreground">
              4. Analytics &amp; Tag Management
            </h2>
            <p>
              WeDoDare uses <strong className="text-foreground font-medium">Google Tag Manager</strong> and
              connected analytics tools to measure aggregate traffic, page performance, and feature usage.
              This data is non-personally identifiable and is used solely to improve the site.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base md:text-lg font-semibold text-foreground">
              5. Third-Party Embedded Services
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong className="text-foreground font-medium">Giscus (GitHub Discussions):</strong>{" "}
                Blog comments are provided via Giscus and GitHub. Signing in to post a comment is
                governed by the{" "}
                <a
                  href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
                >
                  GitHub Privacy Statement
                </a>
                .
              </li>
              <li>
                <strong className="text-foreground font-medium">YouTube IFrame Player API:</strong>{" "}
                Media playback tools such as SlowPin may load YouTube embedded players. Use of embedded
                YouTube content is subject to the{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
                >
                  Google Privacy Policy
                </a>{" "}
                and{" "}
                <a
                  href="https://www.youtube.com/t/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
                >
                  YouTube Terms of Service
                </a>
                .
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base md:text-lg font-semibold text-foreground">
              6. Disclaimer for Free Web Tools
            </h2>
            <p>
              All articles, utilities, and web applications on WeDoDare are provided free of charge on
              an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind.
              WeDoDare is not liable for any direct or indirect loss or damage arising from the use of
              our tools, browser limitations, third-party services, or external links.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base md:text-lg font-semibold text-foreground">
              7. Changes &amp; Contact
            </h2>
            <p>
              This Privacy Policy may be updated as services evolve. Any changes will be posted on this
              page with an updated revision date.
            </p>
            <p>
              Operator: <span className="text-foreground font-medium">Joo</span> · Email:{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </section>
        </article>
      ) : (
        <article className="space-y-8 text-sm md:text-[15px] leading-relaxed text-muted-foreground">
          <section className="space-y-2.5">
            <h2 className="text-base md:text-lg font-semibold text-foreground">
              1. 적용 범위
            </h2>
            <p>
              본 개인정보처리방침은 <strong className="text-foreground font-medium">WeDoDare</strong>{" "}
              (<code className="text-xs">www.wedodare.com</code>) 및 하위 경로에서 제공되는 블로그
              (<code className="text-xs">/blog</code>), 웹 기능(<code className="text-xs">/function/*</code>),
              웹 앱(<code className="text-xs">/apps/*</code>), 플레이(<code className="text-xs">/play/*</code>)
              서비스 전반에 적용됩니다.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base md:text-lg font-semibold text-foreground">
              2. 클라이언트 로컬 처리 및 브라우저 저장소
            </h2>
            <p>
              WeDoDare는 별도의 회원가입 절차를 두지 않으며, 이용자의 개인식별정보를 자체 서버에 직접
              수집·저장하지 않습니다.
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                G2Thumbnail, 수식 마크다운 렌더러, ImageRandomPresentation, ShhTimer, SlowPin 등 웹
                기능·웹 앱에서 입력하는 텍스트·링크 및 로컬 이미지·오디오·비디오 파일은 모두 이용자의
                브라우저 내부에서만 처리되며 WeDoDare 서버로 전송되거나 저장되지 않습니다.
              </li>
              <li>
                다크/라이트 테마, 타이머 설정, 구간 반복 핀 등 사용자 편의 설정을 유지하기 위해
                브라우저 <code className="text-xs">localStorage</code>가 사용될 수 있으며, 해당 데이터는
                이용자 기기에만 저장되고 브라우저 설정에서 언제든 삭제할 수 있습니다.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base md:text-lg font-semibold text-foreground">
              3. 광고 게재 및 쿠키 안내 (Google AdSense)
            </h2>
            <p>
              WeDoDare는 서비스 운영을 위해 <strong className="text-foreground font-medium">Google AdSense</strong>{" "}
              광고를 게재할 수 있습니다.
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Google을 포함한 제3자 광고 공급업체는 이용자의 본 사이트 및 타 웹사이트 방문 기록을
                바탕으로 쿠키를 사용하여 관련성 높은 광고를 게재합니다.
              </li>
              <li>
                Google의 광고 쿠키 사용을 통해 Google 및 파트너사는 이용자의 인터넷 방문 기록에 기반한
                맞춤형 광고를 제공할 수 있습니다.
              </li>
              <li>
                이용자는{" "}
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
                >
                  Google 광고 설정
                </a>
                에서 맞춤형 광고를 해제하거나,{" "}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
                >
                  www.aboutads.info
                </a>
                에서 제3자 광고 공급업체의 쿠키 사용을 차단할 수 있습니다.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base md:text-lg font-semibold text-foreground">
              4. 방문 통계 및 태그 관리 (Google Tag Manager)
            </h2>
            <p>
              WeDoDare는 서비스 품질 개선과 방문 통계 파악을 위해{" "}
              <strong className="text-foreground font-medium">Google Tag Manager</strong> 및 연동된
              분석 도구를 사용합니다. 이를 통해 수집되는 정보는 개인을 직접 식별할 수 없는 비식별
              이용 통계(페이지 조회수, 브라우저 환경 등)에 한정됩니다.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base md:text-lg font-semibold text-foreground">
              5. 외부 임베드 서비스
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong className="text-foreground font-medium">Giscus (GitHub Discussions):</strong>{" "}
                블로그 댓글 기능은 Giscus를 통해 제공되며, 댓글 작성을 위한 GitHub 로그인 및 데이터
                처리는{" "}
                <a
                  href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
                >
                  GitHub 개인정보처리방침
                </a>
                을 따릅니다.
              </li>
              <li>
                <strong className="text-foreground font-medium">YouTube IFrame Player API:</strong>{" "}
                SlowPin 등 영상 재생 기능에는 YouTube 임베드 플레이어가 사용될 수 있으며, 해당 기능
                이용 시{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
                >
                  Google 개인정보처리방침
                </a>{" "}
                및{" "}
                <a
                  href="https://www.youtube.com/t/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
                >
                  YouTube 서비스 약관
                </a>
                이 적용됩니다.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base md:text-lg font-semibold text-foreground">
              6. 무료 웹 도구 이용 안내 및 면책 조항
            </h2>
            <p>
              WeDoDare에서 제공하는 모든 글, 웹 기능 및 웹 앱은 무료로 &lsquo;있는 그대로(AS-IS)&rsquo;
              제공되며, 특정 목적에의 적합성이나 무중단 동작을 보증하지 않습니다. 브라우저 환경 제약,
              외부 서비스 연동, 또는 도구 사용 과정에서 발생하는 직·간접적 손해에 대해 WeDoDare는
              책임을 지지 않습니다.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base md:text-lg font-semibold text-foreground">
              7. 방침 변경 및 문의
            </h2>
            <p>
              본 방침은 서비스 변경 사항에 따라 수정될 수 있으며, 변경 시 본 페이지에 시행일과 함께
              공지합니다.
            </p>
            <p>
              운영자: <span className="text-foreground font-medium">Joo</span> · 이메일:{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </section>
        </article>
      )}
    </div>
  );
}
