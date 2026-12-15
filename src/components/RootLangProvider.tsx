"use client";

import {
  createContext,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { WedodareFooter, WedodareHeader } from "@mrjbk77/wedodare-header";
import type { WedodareRegistryConfig } from "@/lib/nav-registry";

export type RootLang = "en" | "ko";

const LANG_COOKIE_NAME = "wedodare_lang";
const LANG_COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

interface RootLangContextValue {
  lang: RootLang;
  setLang: (next: RootLang) => void;
}

const RootLangContext = createContext<RootLangContextValue>({
  lang: "en",
  setLang: () => {},
});

function parseLang(value: string | null | undefined): RootLang | null {
  if (!value) return null;
  const lower = value.trim().toLowerCase();
  if (lower.startsWith("ko")) return "ko";
  if (lower.startsWith("en")) return "en";
  return null;
}

function readLangCookie(): RootLang | null {
  if (typeof document === "undefined") return null;
  const parts = document.cookie.split(";");
  for (const part of parts) {
    const [rawKey, ...rest] = part.trim().split("=");
    if (rawKey === LANG_COOKIE_NAME) {
      return parseLang(decodeURIComponent(rest.join("=")));
    }
  }
  return null;
}

function writeLangCookie(lang: RootLang) {
  if (typeof document === "undefined") return;
  document.cookie = `${LANG_COOKIE_NAME}=${lang}; path=/; max-age=${LANG_COOKIE_MAX_AGE}; SameSite=Lax`;
}

function LangQuerySync({
  onResolve,
}: {
  onResolve: (lang: RootLang, persistCookie: boolean) => void;
}) {
  const searchParams = useSearchParams();
  const queryParam = searchParams.get("lang");

  useEffect(() => {
    const fromQuery = parseLang(queryParam);
    if (fromQuery) {
      onResolve(fromQuery, true);
      return;
    }
    const fromCookie = readLangCookie();
    if (fromCookie) {
      onResolve(fromCookie, false);
      return;
    }
    onResolve("en", false);
  }, [queryParam, onResolve]);

  return null;
}

interface RootLangProviderProps {
  navConfig: WedodareRegistryConfig;
  children: ReactNode;
}

export function RootLangProvider({
  navConfig,
  children,
}: RootLangProviderProps) {
  const pathname = usePathname() || "/";
  const [lang, setLangState] = useState<RootLang>("en");

  const handleResolve = useCallback((resolved: RootLang, persistCookie: boolean) => {
    setLangState(resolved);
    if (persistCookie) {
      writeLangCookie(resolved);
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = resolved;
    }
  }, []);

  const setLang = useCallback((next: RootLang) => {
    setLangState(next);
    writeLangCookie(next);
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
    }
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.delete("lang");
        const nextUrl = `${url.pathname}${url.search}${url.hash}`;
        window.history.replaceState(window.history.state, "", nextUrl);
      }
    }
  }, []);

  return (
    <RootLangContext.Provider value={{ lang, setLang }}>
      <Suspense fallback={null}>
        <LangQuerySync onResolve={handleResolve} />
      </Suspense>
      <WedodareHeader activePath={pathname} lang={lang} navConfig={navConfig} />
      <main className="flex-grow flex flex-col">{children}</main>
      <WedodareFooter lang={lang} />
    </RootLangContext.Provider>
  );
}

export function useRootLang(): RootLangContextValue {
  return useContext(RootLangContext);
}
