<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## WeDoDare Local Workspace Structure

WeDoDare sub-apps live in the sibling directory `../02-1 web functions/`, organized by section matching `public/nav-config.json`:

- `02-1 web functions/function/` — `/function/[Slug]` apps (`01 google drive link to thumbnail`, `03 prompt archive`, `04 gemini text renderer`)
- `02-1 web functions/apps/` — `/apps/[Slug]` apps (`02 image random presentation`, `05 ShhTimer`, `06 SlowPin`)
- `02-1 web functions/play/` — `/play/[Slug]` apps
- `02-1 web functions/_template/` — shared starter template for new sub-apps

Each sub-app folder is an independent Git repo deployed to Vercel and proxied through `next.config.ts` rewrites + `public/nav-config.json`.

