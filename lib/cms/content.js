// Everything the site and the admin panel read/write goes through here.
import * as store from "./store";

/* ---------------- paths ---------------- */
// "/" -> "_home", "/services/seo" -> "services--seo", "/404" -> "_404"
export const encPath = (p) => (p === "/" ? "_home" : p === "/404" ? "_404" : p.slice(1).replace(/\//g, "--"));
const pageKey = (p) => "pages/" + encPath(p);
const historyKey = (k) => "_private/history/" + k;

const RESERVED = ["/admin", "/api", "/media", "/_next", "/css", "/assets", "/cms"];
export const SYSTEM_PAGES = ["/", "/404"];

export function normalizePath(input) {
  let p = String(input || "").trim().toLowerCase();
  p = p.replace(/^https?:\/\/[^/]+/, "").split(/[?#]/)[0];
  p = "/" + p.replace(/\s+/g, "-").replace(/[^a-z0-9\-/]/g, "").replace(/\/+/g, "/").replace(/^\/|\/$/g, "");
  return p;
}
export function validatePath(p) {
  if (!/^\/[a-z0-9\-/]*$/.test(p)) return "Use only small letters, numbers, - and /";
  if (RESERVED.some((r) => p === r || p.startsWith(r + "/"))) return `"${p}" is reserved by the system`;
  if (p.length > 120) return "URL is too long";
  return null;
}

/* ---------------- settings ---------------- */
export const DEFAULT_SETTINGS = {
  siteName: "Anokha Academy",
  whatsapp: "",
  defaultTheme: "purple",
  showThemePicker: true,
  customCss: "",
  headHtml: "",
  bodyHtml: "",
  redirects: [],
  maintenance: { enabled: false, title: "We'll be back soon", message: "We're updating the website. Please check back in a little while." },
};
export async function getSettings() {
  const s = (await store.get("settings")) || {};
  return { ...DEFAULT_SETTINGS, ...s, maintenance: { ...DEFAULT_SETTINGS.maintenance, ...(s.maintenance || {}) } };
}
export async function saveSettings(patch) {
  const cur = await getSettings();
  const next = { ...cur, ...patch, updatedAt: new Date().toISOString() };
  await store.set("settings", next);
  return next;
}

/* ---------------- layout (header + footer) ---------------- */
export async function getLayout() {
  return (await store.get("layout")) || { header: "", footer: "" };
}
export async function saveLayout(patch) {
  const cur = await getLayout();
  await pushHistory("__layout", cur);
  const next = { ...cur, ...pick(patch, ["header", "footer"]), updatedAt: new Date().toISOString() };
  await store.set("layout", next);
  return next;
}

/* ---------------- pages ---------------- */
const PAGE_FIELDS = ["title", "description", "ogImage", "nav", "type", "published", "jsonLd", "html", "noindex"];
const pick = (o, keys) => Object.fromEntries(keys.filter((k) => o && o[k] !== undefined).map((k) => [k, o[k]]));

export async function getIndex() {
  return (await store.get("pages")) || [];
}
async function saveIndex(list) {
  const uniq = [...new Set(list)];
  await store.set("pages", uniq);
}

export async function listPages() {
  const idx = await getIndex();
  const docs = await store.getMany(idx.map(pageKey));
  return docs
    .map((d, i) => d && { ...d, path: idx[i], html: undefined, size: d.html ? d.html.length : 0 })
    .filter(Boolean);
}

export async function getPage(p) {
  const idx = await getIndex();
  if (!idx.includes(p)) return null;
  const d = await store.get(pageKey(p));
  return d ? { ...d, path: p } : null;
}

// Several reads at once (layout + settings + page) — one round trip on Redis.
export async function getRenderBundle(p) {
  const [idx, layout, settings, page] = await store.getMany(["pages", "layout", "settings", pageKey(p)]);
  const s = settings || {};
  return {
    page: (idx || []).includes(p) && page ? { ...page, path: p } : null,
    layout: layout || { header: "", footer: "" },
    settings: { ...DEFAULT_SETTINGS, ...s, maintenance: { ...DEFAULT_SETTINGS.maintenance, ...(s.maintenance || {}) } },
  };
}

export async function savePage(p, patch, { newPath, addRedirect = true } = {}) {
  const cur = await getPage(p);
  if (!cur) throw new Error("Page not found: " + p);
  const fields = pick(patch, PAGE_FIELDS);
  const contentChanged = ["html", "title", "description", "jsonLd"].some((k) => k in fields && fields[k] !== cur[k]);
  if (contentChanged) await pushHistory(encPath(p), cur);

  let target = p;
  if (newPath && newPath !== p) {
    if (SYSTEM_PAGES.includes(p)) throw new Error("This page's URL can't be changed");
    const err = validatePath(newPath);
    if (err) throw new Error(err);
    const idx = await getIndex();
    if (idx.includes(newPath)) throw new Error("A page already exists at " + newPath);
    target = newPath;
  }
  const next = { ...cur, ...fields, path: target, updatedAt: new Date().toISOString() };
  await store.set(pageKey(target), next);

  if (target !== p) {
    const idx = await getIndex();
    await saveIndex(idx.map((x) => (x === p ? target : x)));
    await store.del(pageKey(p));
    if (addRedirect) {
      const s = await getSettings();
      await saveSettings({ redirects: [...s.redirects.filter((r) => r.from !== p), { from: p, to: target, permanent: true }] });
    }
  }
  return next;
}

export async function createPage({ path: p, title, description = "", html = "", from, type = "page", nav = "", published = true, jsonLd = "" }) {
  const err = validatePath(p);
  if (err) throw new Error(err);
  const idx = await getIndex();
  if (idx.includes(p)) throw new Error("A page already exists at " + p);
  let base = {};
  if (from) {
    base = (await getPage(from)) || {};
    if (!base.html) throw new Error("Template page not found: " + from);
  }
  const doc = {
    title: title || base.title || "New page",
    description: description || base.description || "",
    ogImage: base.ogImage || "/assets/logo-horizontal.png",
    nav: nav || base.nav || "",
    type: type || base.type || "page",
    published,
    jsonLd: jsonLd || "",
    html: html || base.html || "",
    path: p,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  await store.set(pageKey(p), doc);
  await saveIndex([...idx, p]);
  return doc;
}

export async function deletePage(p) {
  if (SYSTEM_PAGES.includes(p)) throw new Error("The home page and 404 page can't be deleted");
  const cur = await getPage(p);
  if (cur) await pushHistory(encPath(p), cur);
  const idx = await getIndex();
  await saveIndex(idx.filter((x) => x !== p));
  await store.del(pageKey(p));
}

/* ---------------- version history ---------------- */
const HISTORY_MAX = 25;
async function pushHistory(k, snapshot) {
  if (!snapshot) return;
  const list = (await store.get(historyKey(k))) || [];
  list.unshift({ ...snapshot, savedAt: new Date().toISOString() });
  await store.set(historyKey(k), list.slice(0, HISTORY_MAX));
}
export async function getHistory(k) {
  return (await store.get(historyKey(k))) || [];
}

/* ---------------- leads (form submissions) ---------------- */
const LEADS_MAX = 5000;
export async function getLeads() {
  return (await store.get("_private/leads")) || [];
}
export async function addLead(lead) {
  const list = await getLeads();
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  list.unshift({ id, ...lead, read: false, createdAt: new Date().toISOString() });
  await store.set("_private/leads", list.slice(0, LEADS_MAX));
  return id;
}
export async function updateLeads(ids, patch) {
  const list = await getLeads();
  await store.set("_private/leads", list.map((l) => (ids.includes(l.id) ? { ...l, ...pick(patch, ["read", "note", "status"]) } : l)));
}
export async function deleteLeads(ids) {
  const list = await getLeads();
  await store.set("_private/leads", list.filter((l) => !ids.includes(l.id)));
}

/* ---------------- media ---------------- */
export async function listMedia() {
  return (await store.get("media")) || [];
}
export async function addMedia({ name, type, size, buffer }) {
  const list = await listMedia();
  const ext = (name.match(/\.([a-z0-9]+)$/i) || [, "bin"])[1].toLowerCase();
  const base = name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "file";
  let file = `${base}.${ext}`;
  for (let i = 2; list.some((m) => m.file === file); i++) file = `${base}-${i}.${ext}`;
  await store.setBlob(file, buffer);
  const item = { file, url: "/media/" + file, type, size, createdAt: new Date().toISOString() };
  await store.set("media", [item, ...list]);
  return item;
}
export async function deleteMedia(file) {
  const list = await listMedia();
  await store.set("media", list.filter((m) => m.file !== file));
  await store.delBlob(file);
}
export async function readMedia(file) {
  const list = await listMedia();
  const item = list.find((m) => m.file === file);
  if (!item) return null;
  const buf = await store.getBlob(file);
  return buf ? { buf, type: item.type } : null;
}
