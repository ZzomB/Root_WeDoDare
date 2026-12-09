import navConfigJson from "../../public/nav-config.json";

export interface LocalizedText {
  ko: string;
  en: string;
}

export type SectionKey = "function" | "apps" | "play" | (string & {});

export interface SectionMeta extends LocalizedText {
  basePath?: string;
}

export type FunctionIconKey =
  | "sparkles"
  | "link"
  | "image"
  | "file-text"
  | "wrench"
  | "code"
  | "calculator"
  | "globe"
  | "terminal"
  | "layers"
  | "book-open"
  | "wand"
  | "layout-grid";

export interface FunctionCardMeta {
  title: string;
  description: string;
  cta: string;
  icon: FunctionIconKey | string;
}

export interface RegistryIntegrationsConfig {
  adsense?: {
    clientId: string;
    enabledByDefault?: boolean;
  };
  gtm?: {
    containerId: string;
    enabledByDefault?: boolean;
  };
}

export interface RegistryFunctionItem {
  href: string;
  label: LocalizedText;
  external?: boolean;
  /** Tier-1 directory section ("function" | "apps" | "play") */
  section?: SectionKey;
  /** Tier-2 optional finer category slug (reserved for future filtering when catalog grows) */
  category?: string;
  /** Whether to render this item as a card on the root home page */
  showOnHome?: boolean;
  /** Optional display order on the root home page (lower numbers appear first) */
  homeOrder?: number;
  /** Whether to include this item's representative URL in /sitemap.xml (defaults to true) */
  includeInSitemap?: boolean;
  /** Per-app AdSense script toggle (inherits integrations.adsense.enabledByDefault) */
  adsense?: boolean;
  /** Per-app Google Tag Manager toggle (inherits integrations.gtm.enabledByDefault) */
  gtm?: boolean;
  /** Metadata used when rendering cards/directory items on the root domain */
  card?: FunctionCardMeta;
}

export interface WedodareRegistryConfig {
  version: number;
  integrations?: RegistryIntegrationsConfig;
  sections?: Record<string, SectionMeta>;
  categories?: Record<string, LocalizedText>;
  navItems: Array<{
    href: string;
    label: LocalizedText;
    external?: boolean;
    adsense?: boolean;
    gtm?: boolean;
  }>;
  functionItems: RegistryFunctionItem[];
  platformItems: Array<{ href: string; label: LocalizedText; external?: boolean }>;
}

const registry = navConfigJson as WedodareRegistryConfig;

export const SITE_ORIGIN = "https://www.wedodare.com";

function inferSectionFromHref(href: string): SectionKey {
  if (href.startsWith("/apps/") || href === "/apps") return "apps";
  if (href.startsWith("/play/") || href === "/play") return "play";
  return "function";
}

export function getNavRegistry(): WedodareRegistryConfig {
  return registry;
}

export function getHomeFunctionItems(): Array<
  RegistryFunctionItem & { card: FunctionCardMeta }
> {
  return registry.functionItems
    .filter(
      (item): item is RegistryFunctionItem & { card: FunctionCardMeta } =>
        item.showOnHome === true && Boolean(item.card)
    )
    .sort(
      (a, b) =>
        (a.homeOrder ?? Number.MAX_SAFE_INTEGER) -
        (b.homeOrder ?? Number.MAX_SAFE_INTEGER)
    );
}

export function getSitemapFunctionEntries(): Array<{
  loc: string;
  changefreq: string;
  priority: string;
}> {
  return registry.functionItems
    .filter((item) => item.includeInSitemap !== false && item.href.startsWith("/"))
    .map((item) => ({
      loc: `${SITE_ORIGIN}${item.href}`,
      changefreq: "weekly",
      priority: "0.8",
    }));
}

export function getFunctionsBySection(options?: {
  onlyHome?: boolean;
  includeEmpty?: boolean;
}): Array<{
  slug: SectionKey;
  meta: SectionMeta;
  items: RegistryFunctionItem[];
}> {
  const sections = registry.sections ?? {};
  const source = options?.onlyHome
    ? registry.functionItems.filter((item) => item.showOnHome === true)
    : registry.functionItems;

  const grouped = new Map<string, RegistryFunctionItem[]>();
  for (const slug of Object.keys(sections)) {
    grouped.set(slug, []);
  }
  for (const item of source) {
    const slug = item.section || inferSectionFromHref(item.href);
    const list = grouped.get(slug) ?? [];
    list.push(item);
    grouped.set(slug, list);
  }

  return Array.from(grouped.entries())
    .filter(([, items]) => options?.includeEmpty || items.length > 0)
    .map(([slug, items]) => ({
      slug,
      meta: sections[slug] ?? { ko: slug, en: slug, basePath: `/${slug}` },
      items,
    }));
}

export function getFunctionsByCategory(options?: { onlyHome?: boolean }): Array<{
  slug: string;
  label: LocalizedText;
  items: RegistryFunctionItem[];
}> {
  const categories = registry.categories ?? {};
  const source = options?.onlyHome
    ? registry.functionItems.filter((item) => item.showOnHome === true)
    : registry.functionItems;

  const grouped = new Map<string, RegistryFunctionItem[]>();
  for (const item of source) {
    const slug = item.category || "uncategorized";
    const list = grouped.get(slug) ?? [];
    list.push(item);
    grouped.set(slug, list);
  }

  return Array.from(grouped.entries()).map(([slug, items]) => ({
    slug,
    label: categories[slug] ?? { ko: slug, en: slug },
    items,
  }));
}
