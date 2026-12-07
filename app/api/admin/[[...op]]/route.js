// Admin API. Every operation (except login/session/setup) needs a valid admin session.
//   /api/admin/<op>   e.g. GET /api/admin/pages, PUT /api/admin/page?path=/about
import { cookies } from "next/headers";
import * as cms from "@/lib/cms/content";
import * as auth from "@/lib/cms/auth";
import { driver, DATA } from "@/lib/cms/store";

export const dynamic = "force-dynamic";

const ok = (data = {}) => Response.json({ ok: true, ...data });
const fail = (error, status = 400) => Response.json({ ok: false, error }, { status });

// Same-origin check for anything that changes data (on top of the SameSite cookie).
function sameOrigin(req) {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try { return new URL(origin).host === (req.headers.get("x-forwarded-host") || req.headers.get("host")); } catch { return false; }
}

const MAX_UPLOAD = 4 * 1024 * 1024;
const ALLOWED_TYPES = /^(image\/(png|jpe?g|gif|webp|svg\+xml|avif|x-icon|vnd\.microsoft\.icon)|application\/pdf|video\/(mp4|webm))$/;

// Split page HTML into its top-level <section> blocks (for the "add section" library).
function topSections(html) {
  const out = [];
  const re = /<section\b|<\/section>/gi;
  let depth = 0, start = -1, m;
  while ((m = re.exec(html))) {
    if (m[0][1] !== "/") { if (depth === 0) start = m.index; depth++; }
    else if (depth > 0 && --depth === 0) out.push(html.slice(start, m.index + 10));
  }
  return out;
}
const textOf = (s) => s.replace(/<svg[\s\S]*?<\/svg>/gi, "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();

const handlers = {
  /* ---------- auth ---------- */
  "GET session": async () => {
    const admin = await auth.isAdmin();
    // the data folder path is only shown to a logged-in admin
    return ok({ admin, passwordSource: await auth.passwordSource(), driver, dataDir: admin && driver === "file" ? DATA : undefined });
  },

  "POST login": async (req) => {
    const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "local";
    if (auth.throttle(ip)) return fail("Too many attempts. Try again in 15 minutes.", 429);
    const { password } = await req.json();
    if (!(await auth.checkPassword(password))) return fail("Wrong password", 401);
    const s = await auth.makeSession();
    (await cookies()).set(s.name, s.value, auth.cookieOptions(s.maxAge));
    return ok();
  },

  "POST logout": async () => {
    (await cookies()).set(auth.COOKIE_NAME, "", auth.cookieOptions(0));
    return ok();
  },

  // First-time setup: only when no password exists anywhere yet.
  "POST setup": async (req) => {
    if (await auth.passwordSource()) return fail("A password is already set", 403);
    if (process.env.NODE_ENV === "production" && !process.env.CMS_ALLOW_SETUP) {
      return fail("Set the ADMIN_PASSWORD environment variable on your server, then log in with it.", 403);
    }
    const { password } = await req.json();
    await auth.setPassword(password);
    const s = await auth.makeSession();
    (await cookies()).set(s.name, s.value, auth.cookieOptions(s.maxAge));
    return ok();
  },

  "POST password": async (req) => {
    const { current, next } = await req.json();
    if (!(await auth.checkPassword(current))) return fail("Current password is wrong", 401);
    await auth.setPassword(next);
    const s = await auth.makeSession(); // re-issue: the secret changed with the password
    (await cookies()).set(s.name, s.value, auth.cookieOptions(s.maxAge));
    return ok();
  },

  /* ---------- dashboard ---------- */
  "GET stats": async () => {
    const [pages, leads, media] = await Promise.all([cms.listPages(), cms.getLeads(), cms.listMedia()]);
    return ok({
      pages: pages.length,
      drafts: pages.filter((p) => p.published === false).length,
      blog: pages.filter((p) => p.type === "blog").length,
      services: pages.filter((p) => p.type === "service").length,
      leads: leads.length,
      unread: leads.filter((l) => !l.read).length,
      media: media.length,
      recentLeads: leads.slice(0, 5),
      recentPages: [...pages].sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt))).slice(0, 6),
      driver,
    });
  },

  /* ---------- pages ---------- */
  "GET pages": async () => ok({ pages: await cms.listPages() }),

  "POST pages": async (req) => {
    const b = await req.json();
    const p = cms.normalizePath(b.path);
    return ok({ page: await cms.createPage({ ...b, path: p }) });
  },

  "GET page": async (req, q) => {
    const page = await cms.getPage(q.get("path"));
    return page ? ok({ page }) : fail("Page not found", 404);
  },

  "PUT page": async (req, q) => {
    const b = await req.json();
    const newPath = b.newPath ? cms.normalizePath(b.newPath) : undefined;
    const page = await cms.savePage(q.get("path"), b, { newPath, addRedirect: b.addRedirect !== false });
    return ok({ page: { ...page, html: undefined } });
  },

  "DELETE page": async (req, q) => {
    await cms.deletePage(q.get("path"));
    return ok();
  },

  "GET history": async (req, q) => {
    const key = q.get("key") === "__layout" ? "__layout" : cms.encPath(q.get("key") || "/");
    return ok({ history: await cms.getHistory(key) });
  },

  // All top-level sections of all pages, so any section can be reused on any page.
  "GET sections": async () => {
    const pages = await cms.listPages();
    const out = [];
    for (const meta of pages) {
      const page = await cms.getPage(meta.path);
      topSections(page?.html || "").forEach((html, i) => {
        const h = html.match(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/i);
        const cls = (html.match(/<section[^>]*class="([^"]*)"/i) || [, ""])[1];
        out.push({ page: meta.path, pageTitle: meta.title, index: i, label: h ? textOf(h[1]).slice(0, 90) : cls || "Section", cls, html });
      });
    }
    return ok({ sections: out });
  },

  /* ---------- header + footer ---------- */
  "GET layout": async () => ok({ layout: await cms.getLayout() }),
  "PUT layout": async (req) => ok({ layout: await cms.saveLayout(await req.json()) }),

  /* ---------- settings ---------- */
  "GET settings": async () => ok({ settings: await cms.getSettings() }),
  "PUT settings": async (req) => {
    const b = await req.json();
    const allowed = ["siteName", "whatsapp", "defaultTheme", "showThemePicker", "customCss", "headHtml", "bodyHtml", "redirects", "maintenance"];
    const patch = Object.fromEntries(Object.entries(b).filter(([k]) => allowed.includes(k)));
    if (patch.redirects) {
      patch.redirects = patch.redirects
        .filter((r) => r && r.from && r.to)
        .map((r) => ({ from: cms.normalizePath(r.from), to: String(r.to).trim(), permanent: !!r.permanent }));
    }
    return ok({ settings: await cms.saveSettings(patch) });
  },

  /* ---------- leads ---------- */
  "GET leads": async () => ok({ leads: await cms.getLeads() }),
  "PATCH leads": async (req) => {
    const { ids, patch } = await req.json();
    await cms.updateLeads(ids || [], patch || {});
    return ok();
  },
  "DELETE leads": async (req) => {
    const { ids } = await req.json();
    await cms.deleteLeads(ids || []);
    return ok();
  },

  /* ---------- media ---------- */
  "GET media": async () => ok({ media: await cms.listMedia() }),
  "POST media": async (req) => {
    const form = await req.formData();
    const files = form.getAll("file").filter((f) => f && typeof f === "object");
    if (!files.length) return fail("No file");
    const items = [];
    for (const f of files) {
      if (f.size > MAX_UPLOAD) return fail(`${f.name} is larger than 4 MB`);
      if (!ALLOWED_TYPES.test(f.type)) return fail(`${f.name}: this file type is not allowed`);
      items.push(await cms.addMedia({ name: f.name, type: f.type, size: f.size, buffer: Buffer.from(await f.arrayBuffer()) }));
    }
    return ok({ items });
  },
  "DELETE media": async (req, q) => {
    await cms.deleteMedia(q.get("file"));
    return ok();
  },

  /* ---------- backup ---------- */
  "GET export": async () => {
    const pages = await cms.listPages();
    const full = await Promise.all(pages.map((p) => cms.getPage(p.path)));
    const data = {
      version: 1,
      exportedAt: new Date().toISOString(),
      settings: await cms.getSettings(),
      layout: await cms.getLayout(),
      pages: full.filter(Boolean),
    };
    return new Response(JSON.stringify(data, null, 1), {
      headers: {
        "Content-Type": "application/json",
        "Content-Disposition": `attachment; filename="anokha-site-backup-${data.exportedAt.slice(0, 10)}.json"`,
      },
    });
  },
  "POST import": async (req) => {
    const data = await req.json();
    if (!data || data.version !== 1 || !Array.isArray(data.pages)) return fail("This is not a valid backup file");
    if (data.settings) await cms.saveSettings(data.settings);
    if (data.layout) await cms.saveLayout(data.layout);
    const existing = new Set((await cms.listPages()).map((p) => p.path));
    for (const p of data.pages) {
      if (existing.has(p.path)) await cms.savePage(p.path, p);
      else await cms.createPage(p);
    }
    return ok({ imported: data.pages.length });
  },
};

const PUBLIC = new Set(["GET session", "POST login", "POST setup", "POST logout"]);

async function handle(req, ctx) {
  const { op } = await ctx.params;
  const key = req.method + " " + (op || []).join("/");
  const fn = handlers[key];
  if (!fn) return fail("Unknown action", 404);
  if (req.method !== "GET" && !sameOrigin(req)) return fail("Bad origin", 403);
  if (!PUBLIC.has(key) && !(await auth.isAdmin())) return fail("Please log in again", 401);
  try {
    return await fn(req, new URL(req.url).searchParams);
  } catch (e) {
    console.error("[admin]", key, e);
    return fail(e.message || "Something went wrong", 500);
  }
}

export { handle as GET, handle as POST, handle as PUT, handle as PATCH, handle as DELETE };
