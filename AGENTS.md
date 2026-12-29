<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## WeDoDare Local Workspace Structure & Deployment

WeDoDare runs on **Cloudflare Workers** (`www.wedodare.com`, zone `wedodare.com`, managed with the `cf` CLI and `cloudflare.config.ts` — do not use Vercel or Next.js `rewrites()`).

- `01 root_WeDoDare` (`wedodare-root`): Root site deployed as a static export (`output: "export"`) on catch-all route `www.wedodare.com/*`. Hosts `public/nav-config.json`, unified `/sitemap.xml`, `/robots.txt`, `/ads.txt`, and `/llms.txt`.
- `00 WEDODAREBLOG my main blog` (`wedodare-blog`): Notion-backed static export mounted at `www.wedodare.com/blog*`. On deploy, automatically triggers `wedodare-root`'s Deploy Hook so home recent posts, `/sitemap.xml`, and `/llms.txt` stay synced.
- `02-1 web functions/` — Sub-apps organized by section matching `public/nav-config.json`:
  - `function/` — `/function/[Slug]` (`01 google drive link to thumbnail`, `03 prompt archive`, `04 gemini text renderer`, `11 PdfInkFill`, `12 OnceMemo`)
  - `apps/` — `/apps/[Slug]` (`02 image random presentation`, `05 ShhTimer`, `06 SlowPin`, `07 PitchInk`)
  - `play/` — `/play/[Slug]` (local prototypes / future games)
  - `_template/` — shared starter template for new sub-apps

### Sub-App Routing & Registration Rules

- Each sub-app is an independent Git repo deployed as its own Cloudflare Worker and connected to **Cloudflare Workers Builds** (`main` branch auto-deploy, `previews_enabled: false`, `workersDev: false`).
- **Single-wildcard Workers Route rule:** Sub-apps MUST mount using a single wildcard trigger `www.wedodare.com/<basePath>*` (never 2 separate rules `/<basePath>` + `/<basePath>/*`), because Cloudflare Workers Routes match the full URL including query strings (`?...`). Avoid creating a new slug that is a prefix of another slug in the same section.
- Registering a deployed sub-app in `01 root_WeDoDare` only requires adding its entry to `public/nav-config.json` and pushing to `main` (Workers Builds automatically rebuilds and deploys `wedodare-root`).
