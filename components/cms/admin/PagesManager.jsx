"use client";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { api } from "@/components/cms/upload";
import MediaPicker, { Modal } from "@/components/cms/MediaPicker";
import { Head, useToast, ago, fmtDate, TYPE_LABEL } from "./ui";
import { slugify, syncToc } from "@/components/cms/dom-utils";

const TABS = [["", "All"], ["page", "Pages"], ["service", "Services"], ["blog", "Blog posts"], ["system", "System"]];
const NAV_OPTS = [["", "None"], ["home", "Home"], ["about", "About"], ["services", "Services"], ["work", "Work"], ["blog", "Blog"], ["academy", "Academy"], ["contact", "Contact"]];

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const BLANK_PAGE = (title) =>
  `<section class="page-hero"> <div class="hero-bg" aria-hidden="true"><div class="grid-lines"></div><div class="blob b1"></div></div> <div class="container">` +
  `<nav class="crumbs load-in" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">${esc(title)}</span></nav>` +
  `<p class="kicker mono load-in" style="--d:.08s">Anokha Academy</p><h1 class="page-title load-in" style="--d:.14s">${esc(title)}</h1>` +
  `<p class="page-lead load-in" style="--d:.22s">Write a short introduction for this page.</p></div></section>` +
  `<section class="sec sec-flush"><div class="container"><article class="legal"><h2>First heading</h2><p>Click on any text in the visual editor to change it. Use “+ Add section” to copy any section from your other pages.</p></article></div></section>`;

export default function PagesManager() {
  const sp = useSearchParams();
  const [pages, setPages] = useState(null);
  const [type, setType] = useState(sp.get("type") || "");
  const [q, setQ] = useState("");
  const [edit, setEdit] = useState(null);      // page path whose settings are open
  const [creating, setCreating] = useState(sp.get("new") || null);
  const [toast, toastNode] = useToast();

  const load = () => api("pages").then((r) => setPages(r.pages)).catch((e) => toast(e.message, true));
  useEffect(() => { load(); }, []);
  useEffect(() => { setType(sp.get("type") || ""); }, [sp]);
  useEffect(() => { const o = sp.get("open"); if (o) setEdit(o); }, [sp]);

  const shown = useMemo(() => (pages || [])
    .filter((p) => !type || p.type === type)
    .filter((p) => !q || (p.title + " " + p.path).toLowerCase().includes(q.toLowerCase())), [pages, type, q]);

  const setTab = (t) => { setType(t); history.replaceState(null, "", t ? "?type=" + t : location.pathname); };

  const duplicate = async (p) => {
    const to = prompt("URL for the copy:", p.path === "/" ? "/home-copy" : p.path + "-copy");
    if (!to) return;
    try {
      const r = await api("pages", { method: "POST", body: { from: p.path, path: to, title: p.title, type: p.type === "system" ? "page" : p.type, published: false } });
      toast("Copy created as a draft: " + r.page.path);
      load();
    } catch (e) { toast(e.message, true); }
  };
  const remove = async (p) => {
    if (!confirm(`Delete "${p.title}" (${p.path})?\n\nIt will disappear from the website. A copy is kept in its version history.`)) return;
    try { await api("page?path=" + encodeURIComponent(p.path), { method: "DELETE" }); toast("Page deleted"); load(); }
    catch (e) { toast(e.message, true); }
  };

  const title = { blog: "Blog posts", service: "Services", page: "Pages", system: "System pages" }[type] || "All pages";

  return (
    <>
      <Head title={title} sub="Click ✎ Edit to change a page visually, or ⚙ for its title, URL and Google settings.">
        <button className="cmsx-btn" onClick={() => setCreating("blog")}>✍ New blog post</button>
        <button className="cmsx-btn" onClick={() => setCreating("service")}>◆ New service</button>
        <button className="cmsx-btn primary" onClick={() => setCreating("page")}>＋ New page</button>
      </Head>

      <div className="tabs">
        {TABS.map(([t, l]) => <button key={t} className={type === t ? "on" : ""} onClick={() => setTab(t)}>{l}{pages && <> · {t ? pages.filter((p) => p.type === t).length : pages.length}</>}</button>)}
      </div>
      <div className="toolbar"><input className="cmsx-input" placeholder="Search pages…" value={q} onChange={(e) => setQ(e.target.value)} /></div>

      <div className="card" style={{ padding: 0 }}>
        {!pages ? <p className="empty">Loading…</p> : !shown.length ? <p className="empty">No pages here yet.</p> : (
          <div className="tbl-wrap"><table className="tbl">
            <thead><tr><th>Page</th><th className="hide-sm">Type</th><th>Status</th><th className="hide-sm">Updated</th><th /></tr></thead>
            <tbody>
              {shown.map((p) => (
                <tr key={p.path}>
                  <td className="t-title"><b>{p.title?.split(" | ")[0] || "(no title)"}</b><small>{p.path}</small></td>
                  <td className="hide-sm"><span className="badge">{TYPE_LABEL[p.type] || p.type}</span></td>
                  <td>{p.published === false ? <span className="badge warn">Draft</span> : <span className="badge ok">Live</span>}{p.noindex && <> <span className="badge">Hidden from Google</span></>}</td>
                  <td className="hide-sm" style={{ color: "var(--muted)", whiteSpace: "nowrap" }}>{ago(p.updatedAt)}</td>
                  <td>
                    <div className="acts">
                      <a className="cmsx-btn sm primary" href={p.path + "?cms-edit=1"}>✎ Edit</a>
                      <button className="cmsx-btn sm" onClick={() => setEdit(p.path)}>⚙ Settings</button>
                      <a className="cmsx-btn sm" href={p.path} target="_blank" rel="noopener">↗</a>
                      <button className="cmsx-btn sm" onClick={() => duplicate(p)} title="Duplicate">⧉</button>
                      {p.path !== "/" && p.path !== "/404" && <button className="cmsx-btn sm danger" onClick={() => remove(p)} title="Delete">🗑</button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table></div>
        )}
      </div>

      {edit && <PageSettings path={edit} onClose={() => { setEdit(null); history.replaceState(null, "", type ? "?type=" + type : location.pathname); }} onSaved={(msg) => { toast(msg); load(); }} onError={(m) => toast(m, true)} />}
      {creating && pages && <CreatePage kind={creating} pages={pages} onClose={() => setCreating(null)} onCreated={(p) => { load(); setCreating(null); toast("Created! Opening the editor…"); setTimeout(() => (location.href = p.path + "?cms-edit=1"), 700); }} onError={(m) => toast(m, true)} />}
      {toastNode}
    </>
  );
}

/* ---------------- page settings (SEO, URL, status, schema, history) ---------------- */
function PageSettings({ path, onClose, onSaved, onError }) {
  const [p, setP] = useState(null);
  const [f, setF] = useState(null);
  const [tab, setTab] = useState("seo");
  const [hist, setHist] = useState(null);
  const [media, setMedia] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api("page?path=" + encodeURIComponent(path)).then((r) => {
      setP(r.page);
      setF({ title: r.page.title || "", description: r.page.description || "", newPath: r.page.path, ogImage: r.page.ogImage || "",
        nav: r.page.nav || "", type: r.page.type || "page", published: r.page.published !== false, noindex: !!r.page.noindex,
        jsonLd: r.page.jsonLd || "", addRedirect: true });
    }).catch((e) => { onError(e.message); onClose(); });
  }, [path]);
  useEffect(() => {
    if (tab === "history" && !hist) api("history?key=" + encodeURIComponent(path)).then((r) => setHist(r.history)).catch((e) => onError(e.message));
  }, [tab]);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const system = path === "/" || path === "/404";

  const save = async () => {
    if (f.jsonLd.trim()) { try { JSON.parse(f.jsonLd); } catch { return onError("Schema (JSON-LD) is not valid JSON"); } }
    setBusy(true);
    try {
      const body = { ...f };
      if (system || body.newPath === p.path) delete body.newPath;
      const r = await api("page?path=" + encodeURIComponent(path), { method: "PUT", body });
      onSaved("Saved ✓" + (r.page.path !== path ? " — new URL " + r.page.path : ""));
      onClose();
    } catch (e) { onError(e.message); }
    setBusy(false);
  };

  const restore = async (h) => {
    if (!confirm(`Restore the version from ${fmtDate(h.savedAt)}? The current version is kept in history too.`)) return;
    try {
      await api("page?path=" + encodeURIComponent(path), { method: "PUT", body: { html: h.html, title: h.title, description: h.description, jsonLd: h.jsonLd || "" } });
      onSaved("Version restored ✓");
      onClose();
    } catch (e) { onError(e.message); }
  };

  return (
    <Modal title={p ? "Page settings · " + p.path : "Loading…"} onClose={onClose} wide footer={tab !== "history" && f && <>
      <button className="cmsx-btn" onClick={onClose}>Cancel</button>
      <button className="cmsx-btn primary" disabled={busy} onClick={save}>{busy ? "Saving…" : "Save settings"}</button>
    </>}>
      {!f ? <p className="cmsx-muted">Loading…</p> : (
        <>
          <div className="tabs">
            {[["seo", "Google & sharing"], ["page", "URL & status"], ["schema", "Schema (advanced)"], ["history", "Version history"]].map(([k, l]) =>
              <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>)}
          </div>

          {tab === "seo" && (
            <>
              <label className="cmsx-label">Page title (shown in Google & browser tab) · {f.title.length}/60</label>
              <input className="cmsx-input" value={f.title} onChange={set("title")} />
              <label className="cmsx-label">Description (shown under the title in Google) · {f.description.length}/160</label>
              <textarea className="cmsx-input" rows={3} value={f.description} onChange={set("description")} />
              <div style={{ border: "1px solid var(--line)", borderRadius: 12, padding: 14, marginTop: 14 }}>
                <small style={{ color: "#1a7f37" }}>yourwebsite.com{p.path === "/" ? "" : p.path}</small>
                <div style={{ color: "#1a0dab", fontSize: 18, margin: "2px 0" }}>{f.title || "(no title)"}</div>
                <div style={{ color: "#4d5156", fontSize: 13 }}>{f.description.slice(0, 160) || "(no description)"}</div>
              </div>
              <label className="cmsx-label">Share image (WhatsApp / Facebook / LinkedIn preview)</label>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                {f.ogImage && <img src={f.ogImage} alt="" style={{ width: 120, height: 63, objectFit: "cover", borderRadius: 8, border: "1px solid var(--line)" }} />}
                <input className="cmsx-input" value={f.ogImage} onChange={set("ogImage")} />
                <button className="cmsx-btn" onClick={() => setMedia(true)}>Choose</button>
              </div>
              <label className="check"><input type="checkbox" checked={f.noindex} onChange={set("noindex")} /> Hide this page from Google (noindex)</label>
            </>
          )}

          {tab === "page" && (
            <div className="form-grid">
              <div className="full">
                <label className="cmsx-label">Page URL</label>
                <input className="cmsx-input" value={f.newPath} disabled={system} onChange={set("newPath")} />
                {system ? <p className="hint">The home page and 404 page always keep their URL.</p> : f.newPath !== p.path && (
                  <label className="check"><input type="checkbox" checked={f.addRedirect} onChange={set("addRedirect")} /> Send visitors of the old URL ({p.path}) to the new one (recommended)</label>
                )}
              </div>
              <div>
                <label className="cmsx-label">Status</label>
                <select className="cmsx-select" value={f.published ? "1" : "0"} disabled={path === "/404"} onChange={(e) => setF({ ...f, published: e.target.value === "1" })}>
                  <option value="1">Live — everyone can see it</option>
                  <option value="0">Draft — only you (logged in) can see it</option>
                </select>
              </div>
              <div>
                <label className="cmsx-label">Page type</label>
                <select className="cmsx-select" value={f.type} disabled={system} onChange={set("type")}>
                  <option value="page">Page</option><option value="service">Service</option><option value="blog">Blog post</option>
                  {system && <option value="system">System</option>}
                </select>
              </div>
              <div>
                <label className="cmsx-label">Highlight in the top menu</label>
                <select className="cmsx-select" value={f.nav} onChange={set("nav")}>
                  {NAV_OPTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </div>
            </div>
          )}

          {tab === "schema" && (
            <>
              <p className="hint" style={{ marginTop: 0 }}>Structured data (JSON-LD) helps Google show rich results like FAQs and articles. Leave empty if unsure.</p>
              <textarea className="cmsx-textarea code-area" value={f.jsonLd} onChange={set("jsonLd")} placeholder='{"@context":"https://schema.org","@type":"WebPage"}' />
              {f.jsonLd && <button className="cmsx-btn sm" style={{ marginTop: 8 }} onClick={() => { try { setF({ ...f, jsonLd: JSON.stringify(JSON.parse(f.jsonLd), null, 2) }); } catch { onError("Not valid JSON"); } }}>Format JSON</button>}
            </>
          )}

          {tab === "history" && (
            !hist ? <p className="cmsx-muted">Loading…</p> : !hist.length ? <p className="empty">No older versions yet. Every time you save, the previous version is kept here (last 25).</p> : (
              <div className="hist">
                {hist.map((h, i) => (
                  <div key={i} className="hist-item">
                    <div><b>{fmtDate(h.savedAt)}</b><br /><small className="cmsx-muted">{h.title?.split(" | ")[0]} · {Math.round((h.html || "").length / 1024)} KB</small></div>
                    <button className="cmsx-btn sm" onClick={() => restore(h)}>Restore this version</button>
                  </div>
                ))}
              </div>
            )
          )}
        </>
      )}
      {media && <MediaPicker onClose={() => setMedia(false)} onPick={(u) => { setF({ ...f, ogImage: u }); setMedia(false); }} />}
    </Modal>
  );
}

/* ---------------- create page / blog post / service ---------------- */
function CreatePage({ kind, pages, onClose, onCreated, onError }) {
  const blogs = pages.filter((p) => p.type === "blog");
  const services = pages.filter((p) => p.type === "service");
  const prefix = kind === "blog" ? "/blog/" : kind === "service" ? "/services/" : "/";
  const today = new Date().toISOString().slice(0, 10);
  const [f, setF] = useState({
    title: "", slug: "", slugTouched: false, description: "",
    start: kind === "blog" ? blogs[0]?.path || "" : kind === "service" ? services[0]?.path || "" : "blank",
    published: kind !== "page", date: today, readTime: "4", topic: "", addCard: true,
  });
  const [topics, setTopics] = useState([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (kind !== "blog") return;
    api("page?path=/blog").then((r) => {
      const doc = new DOMParser().parseFromString(r.page.html, "text/html");
      const t = [...doc.querySelectorAll(".bf[data-f]")].filter((b) => b.dataset.f !== "all").map((b) => [b.dataset.f, b.textContent.trim()]);
      setTopics(t);
      if (t[0]) setF((x) => ({ ...x, topic: t[0][0] }));
    }).catch(() => {});
  }, [kind]);

  const set = (k) => (e) => {
    const v = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setF((x) => ({ ...x, [k]: v, ...(k === "title" && !x.slugTouched ? { slug: slugify(v) } : {}), ...(k === "slug" ? { slugTouched: true } : {}) }));
  };

  const create = async () => {
    if (!f.title.trim()) return onError("Please enter a title");
    if (!f.slug.trim()) return onError("Please enter a URL");
    setBusy(true);
    try {
      const path = prefix + slugify(f.slug);
      const fullTitle = f.title.trim() + " | Anokha Academy";
      let html = "", jsonLd = "";

      if (kind === "page" && f.start === "blank") {
        html = BLANK_PAGE(f.title.trim());
      } else {
        const tpl = (await api("page?path=" + encodeURIComponent(f.start))).page;
        const doc = new DOMParser().parseFromString("<main>" + tpl.html + "</main>", "text/html");
        const main = doc.querySelector("main");
        const h1 = main.querySelector("h1");
        if (h1 && kind !== "page") h1.textContent = f.title.trim();
        const lead = main.querySelector(".page-lead");
        if (lead && kind !== "page") lead.textContent = f.description || "Write a one-line summary here. Click this text in the editor to change it.";
        const crumb = main.querySelector('.crumbs [aria-current="page"]');
        if (crumb && kind === "service") crumb.textContent = f.title.trim();

        if (kind === "blog") {
          const d = new Date(f.date + "T12:00:00");
          const dateTxt = d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
          const by = main.querySelector(".post-byline small");
          if (by) by.textContent = `${dateTxt} · ${f.readTime} min read`;
          const topic = topics.find((t) => t[0] === f.topic);
          const kick = main.querySelector(".kicker a");
          if (kick && topic) { kick.textContent = topic[1]; kick.setAttribute("href", "/services/" + topic[0]); }
          const art = main.querySelector("article.article");
          if (art) art.innerHTML = "<p>Start writing your article here. Click this text in the editor and type.</p><h2>First heading</h2><p>Add more paragraphs with “+ Text”, or duplicate this one.</p><h2>Second heading</h2><p>Keep sentences short and simple.</p>";
          syncToc(main);
          // "Related service" box → the chosen topic's service page
          const side = main.querySelector(".side-svc");
          const svc = topic && pages.find((p) => p.path === "/services/" + topic[0]);
          if (side && svc) {
            const h3 = side.querySelector("h3"); if (h3) h3.textContent = topic[1];
            const sp = side.querySelector("p"); if (sp) sp.textContent = svc.description;
            side.querySelectorAll("a").forEach((a) => {
              const href = a.getAttribute("href") || "";
              if (href.startsWith("/services/")) a.setAttribute("href", svc.path);
              else if (href.includes("?service=")) a.setAttribute("href", "/contact?service=" + topic[0]);
            });
          }
          jsonLd = JSON.stringify({ "@context": "https://schema.org", "@type": "BlogPosting", headline: f.title.trim(), description: f.description, datePublished: f.date, dateModified: f.date, author: { "@type": "Organization", name: "Anokha Academy" }, publisher: { "@type": "Organization", name: "Anokha Academy" } });

          if (f.addCard && f.published) {
            const blog = (await api("page?path=/blog")).page;
            const bdoc = new DOMParser().parseFromString("<main>" + blog.html + "</main>", "text/html");
            const grid = bdoc.querySelector("#postGrid");
            const sample = grid?.querySelector(".post-card");
            if (sample) {
              const card = sample.cloneNode(true);
              card.setAttribute("href", path);
              if (topic) { card.dataset.cat = topic[0]; const tag = card.querySelector(".pc-tag"); if (tag) tag.textContent = topic[1]; }
              const meta = card.querySelector(".post-meta"); if (meta) meta.textContent = `${dateTxt} · ${f.readTime} min read`;
              const h3 = card.querySelector("h3"); if (h3) h3.textContent = f.title.trim();
              const pp = card.querySelector(".post-card-body p"); if (pp) pp.textContent = f.description;
              grid.prepend(card);
              await api("page?path=/blog", { method: "PUT", body: { html: bdoc.querySelector("main").innerHTML } });
            }
          }
        }
        html = main.innerHTML;
        if (kind === "service") jsonLd = "";
      }

      const r = await api("pages", { method: "POST", body: {
        path, title: fullTitle, description: f.description, html, jsonLd,
        type: kind, nav: kind === "blog" ? "blog" : kind === "service" ? "services" : "", published: f.published,
      } });
      onCreated(r.page);
    } catch (e) { onError(e.message); }
    setBusy(false);
  };

  const heading = { page: "New page", blog: "New blog post", service: "New service page" }[kind];
  const templates = kind === "blog" ? blogs : kind === "service" ? services : pages.filter((p) => p.type !== "system");

  return (
    <Modal title={heading} onClose={onClose} footer={<>
      <button className="cmsx-btn" onClick={onClose}>Cancel</button>
      <button className="cmsx-btn primary" disabled={busy} onClick={create}>{busy ? "Creating…" : "Create & open editor"}</button>
    </>}>
      <label className="cmsx-label">{kind === "blog" ? "Article title" : "Page name"}</label>
      <input className="cmsx-input" autoFocus value={f.title} onChange={set("title")} placeholder={kind === "blog" ? "e.g. 5 ways to get more leads from Instagram" : "e.g. Pricing"} />
      <label className="cmsx-label">URL</label>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <code style={{ color: "var(--muted)" }}>{prefix}</code>
        <input className="cmsx-input" value={f.slug} onChange={set("slug")} placeholder="my-page" />
      </div>
      <label className="cmsx-label">Short description {kind === "blog" ? "(shown on the blog card and in Google)" : "(for Google)"}</label>
      <textarea className="cmsx-input" rows={2} value={f.description} onChange={set("description")} />

      {kind === "blog" && (
        <div className="form-grid">
          <div><label className="cmsx-label">Topic</label>
            <select className="cmsx-select" value={f.topic} onChange={set("topic")}>{topics.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></div>
          <div><label className="cmsx-label">Date</label><input className="cmsx-input" type="date" value={f.date} onChange={set("date")} /></div>
          <div><label className="cmsx-label">Read time (minutes)</label><input className="cmsx-input" type="number" min="1" value={f.readTime} onChange={set("readTime")} /></div>
        </div>
      )}

      <label className="cmsx-label">{kind === "page" ? "Start from" : "Copy the design of"}</label>
      <select className="cmsx-select" value={f.start} onChange={set("start")}>
        {kind === "page" && <option value="blank">Simple blank page</option>}
        {templates.map((p) => <option key={p.path} value={p.path}>{p.title?.split(" | ")[0]} ({p.path})</option>)}
      </select>
      {kind === "service" && <p className="hint">The new page copies the chosen service's layout. Afterwards, add it to the menu from Header & footer (duplicate a menu item in the visual editor).</p>}

      <label className="check"><input type="checkbox" checked={f.published} onChange={set("published")} /> Publish now (untick to keep it as a draft)</label>
      {kind === "blog" && <label className="check"><input type="checkbox" checked={f.addCard && f.published} disabled={!f.published} onChange={set("addCard")} /> Add a card for this post on the Blog page</label>}
    </Modal>
  );
}
