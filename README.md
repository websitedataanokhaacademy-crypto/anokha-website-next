# Anokha Academy — Next.js + Admin panel

The website and a built-in admin panel to change everything on it: text, images, links, sections, pages,
blog posts, menu, footer, SEO, WhatsApp number, theme, custom code, redirects, and form leads.

```bash
npm install
npm run dev      # site:  http://localhost:3000
                 # admin: http://localhost:3000/admin
npm run build && npm start
```

The admin password is `ADMIN_PASSWORD` in `.env.local`. You can change it later in **Admin → Settings → Password**.

## Admin panel (`/admin`)

| Section | What you can do |
|---|---|
| **Visual editor** (open any page with `?cms-edit=1`, or click **✎ Edit**) | Click any text and type; click an image to replace it (upload or media library); change link URLs; duplicate, move, hide or delete any block; add sections (copy any section from any page, or a blank one); edit raw HTML of an element or the whole page; undo/redo; `Ctrl/⌘+S` saves. Header and footer are editable here too (use **Show menu** / **Open mobile menu**). |
| **Pages** | List, search, create (blank or copy of a page), duplicate, delete, draft/live, rename URL (adds a redirect automatically), SEO title/description with a Google preview, share image, noindex, JSON-LD schema, version history with restore (last 25 saves). |
| **Blog posts / Services** | “New blog post” copies a post layout, fills title/date/topic, rebuilds the table of contents, and adds a card to the Blog page. “New service” copies a service page layout. |
| **Header & footer** | Visual editing (via the editor) or raw HTML, with version history. |
| **Media library** | Upload images/PDF/video (big photos are shrunk in the browser), copy links, delete. |
| **Leads** | Every contact/academy form submission, with WhatsApp/call buttons, read/unread, search, CSV export. |
| **Settings** | WhatsApp number, default colour theme, theme picker on/off, custom CSS, code in `<head>` / end of `<body>` (Analytics, Pixel, verification), redirects, maintenance mode, password, backup download/restore. |

A logged-in admin also sees a small bar on the live site (**Edit this page / Page settings / Admin**). Draft pages are visible only to the admin.

## How it works

| Path | What |
|---|---|
| `content/pages.json` | List of page URLs |
| `content/pages/*.json` | One file per page: SEO fields + page HTML (`/` = `_home.json`, `/services/seo-services` = `services--seo-services.json`) |
| `content/layout.json` | Shared header + footer HTML |
| `content/settings.json` | Site settings (created on first save) |
| `content/media/` | Uploaded files (created on first upload), served at `/media/<file>` |
| `content/_private/` | Leads, password hash, version history — **git-ignored** |
| `app/(site)/[[...slug]]/page.jsx` | Renders every public URL from the content store |
| `app/(site)/layout.jsx` | `<html>`/`<head>` for the site + settings (custom CSS/code, theme, WhatsApp) |
| `app/(admin)/` | Admin panel (own root layout, so site CSS/JS don't load there) |
| `app/api/admin/[[...op]]/route.js` | Admin API (all actions require login) |
| `app/api/leads/route.js` | Public endpoint the site forms post to |
| `components/cms/CmsEditor.jsx` | The visual editor |
| `lib/cms/` | Storage (`store.js`), content model (`content.js`), login (`auth.js`), render helpers |
| `lib/site.js` | Original site interactions (now reads WhatsApp/theme from Settings and saves form leads) |
| `backup/` | The original hard-coded JSX pages and components, kept for reference (not used by the app) |

## Hosting

- **Hostinger web/cloud hosting (Node.js apps, e.g. Premium Web Hosting)**: upload `deploy/anokha-hostinger.zip`
  (rebuild it with the `zip` command below) in hPanel → Websites → Add website → Node.js app → Upload your files.
  Node 20.x or 22.x, build `npm run build`, start `npm start`. Hostinger replaces the build folder on every deploy, so
  the CMS automatically saves edits, leads and uploads in `<domain folder>/cms-data` (outside the build); the
  path is shown in Admin → Settings → Backup. Set `CMS_DATA_DIR` to override it.
  After the site is live, change content from the admin panel: data saved in `cms-data` takes priority over the
  `content/` files in a new upload.
  ```bash
  zip -r deploy/anokha-hostinger.zip app components lib content public next.config.mjs jsconfig.json \
    package.json package-lock.json README.md -x 'content/_private/*' -x '*.DS_Store'
  ```
- **Normal Node server / VPS** (`npm run build && npm start`, PM2, Docker, Hostinger VPS…): works as is. Edits are
  saved as files in `content/`. Back up that folder (or use Settings → Backup).
- **Vercel / Netlify** (read-only file system): create a free **Upstash Redis** database and set
  `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (Vercel's Upstash integration sets `KV_REST_API_URL` /
  `KV_REST_API_TOKEN`, which also work). The content in `content/` is used as the starting point; edits go to Redis.
- Always set `ADMIN_PASSWORD` and `ADMIN_SECRET` (any long random string) in the hosting environment variables.
- Set `NEXT_PUBLIC_SITE_URL=https://your-domain.com` so share images get absolute URLs.

## Notes

- **Stylesheet** is linked from `/public` instead of imported, on purpose: Next's CSS compiler rewrites some rules (it drops `translate:` when a rule also sets `transform:`), which moved the hero phone mockup. To change styles, use **Settings → Custom code → Custom CSS**.
- **Links** are plain `<a>` tags (full page loads, like the original), because `lib/site.js` sets up each page once on load.
- **Old URLs** like `/about.html` redirect (308) to the new clean URLs (`next.config.mjs`).
