import navConfigJson from "../../public/nav-config.json";

export interface LocalizedText {
  ko: string;
  en: string;
}

export type SectionKey = "apps" | "function" | (string & {});

export interface SectionMeta extends LocalizedText {
  subtitle?: LocalizedText;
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
  summary?: LocalizedText;
  iconUrl?: string;
  description?: string;
  cta?: string;
  icon?: FunctionIconKey | string;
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
  /** Tier-1 directory section ("apps" | "function") */
  section?: SectionKey;
  /** Tier-2 optional finer category slug (reserved for future filtering when catalog grows) */
  category?: string;
  /** Opt-out flag: set true to hide an item from the root home directory */
  hiddenOnHome?: boolean;
  /** @deprecated Legacy opt-in flag kept for backward compatibility */
  showOnHome?: boolean;
  /** Optional display order within its section on the root home page (lower numbers appear first) */
  homeOrder?: number;
  /** Whether to include this item's representative URL in /sitemap.xml (defaults to true) */
  includeInSitemap?: boolean;
  /** Optional ISO date string (YYYY-MM-DD) used as <lastmod> in /sitemap.xml */
  lastModified?: string;
  /** Per-app AdSense script toggle (inherits integrations.adsense.enabledByDefault) */
  adsense?: boolean;
  /** Per-app Google Tag Manager toggle (inherits integrations.gtm.enabledByDefault) */
  gtm?: boolean;
  /** Metadata used when rendering directory rows on the root domain */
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

export interface DirectoryItem {
  href: string;
  title: string;
  summary: LocalizedText;
  iconUrl: string;
  external?: boolean;
}

export interface DirectorySection {
  slug: SectionKey;
  meta: SectionMeta;
  items: DirectoryItem[];
}

const registry = navConfigJson as WedodareRegistryConfig;

export const SITE_ORIGIN = "https://www.wedodare.com";

const HOME_SECTION_ORDER: SectionKey[] = ["apps", "function"];

function inferSectionFromHref(href: string): SectionKey {
  if (href.startsWith("/apps/") || href === "/apps") return "apps";
  return "function";
}

function getDefaultFaviconUrl(href: string): string {
  const normalized = href.endsWith("/") ? href.slice(0, -1) : href;
  return `${normalized}/favicon.ico`;
}

export function getNavRegistry(): WedodareRegistryConfig {
  return registry;
}

export function getHomeDirectorySections(): DirectorySection[] {
  const sections = registry.sections ?? {};
  const visibleItems = registry.functionItems.filter(
    (item) => item.hiddenOnHome !== true
  );

  const grouped = new Map<SectionKey, RegistryFunctionItem[]>();
  for (const slug of HOME_SECTION_ORDER) {
    grouped.set(slug, []);
  }

  for (const item of visibleItems) {
    const slug = item.section || inferSectionFromHref(item.href);
    const list = grouped.get(slug) ?? [];
    list.push(item);
    grouped.set(slug, list);
  }

  const orderedSlugs: SectionKey[] = [
    ...HOME_SECTION_ORDER,
    ...Array.from(grouped.keys()).filter(
      (slug) => !HOME_SECTION_ORDER.includes(slug)
    ),
  ];

  return orderedSlugs
    .map((slug) => {
      const items = (grouped.get(slug) ?? [])
        .slice()
        .sort(
          (a, b) =>
            (a.homeOrder ?? Number.MAX_SAFE_INTEGER) -
            (b.homeOrder ?? Number.MAX_SAFE_INTEGER)
        )
        .map<DirectoryItem>((item) => ({
          href: item.href,
          title: item.card?.title || item.label.en,
          summary: item.card?.summary ?? {
            en: item.label.en,
            ko: item.label.ko,
          },
          iconUrl: item.card?.iconUrl || getDefaultFaviconUrl(item.href),
          external: item.external,
        }));

      const meta: SectionMeta = sections[slug] ?? {
        ko: slug,
        en: slug,
        basePath: `/${slug}`,
      };

      return { slug, meta, items };
    })
    .filter((section) => section.items.length > 0);
}

export function getSitemapFunctionEntries(): Array<{
  loc: string;
  lastmod?: string;
  changefreq: string;
  priority: string;
}> {
  return registry.functionItems
    .filter((item) => item.includeInSitemap !== false && item.href.startsWith("/"))
    .map((item) => ({
      loc: `${SITE_ORIGIN}${item.href}`,
      ...(item.lastModified ? { lastmod: item.lastModified } : {}),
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
    ? registry.functionItems.filter((item) => item.hiddenOnHome !== true)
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
    ? registry.functionItems.filter((item) => item.hiddenOnHome !== true)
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
