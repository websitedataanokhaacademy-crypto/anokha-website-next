"use client";
// Visual editor. Opens on any page with ?cms-edit=1 (admins only).
// Click anything to select it → type to change text, swap images, change links, duplicate / move / delete
// blocks, add new sections, or edit the raw HTML. Header and footer are shared by every page.
import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import MediaPicker, { Modal } from "./MediaPicker";
import { api } from "./upload";
import { SHARED_CSS, EDITOR_CSS } from "./ui-css";
import { syncToc } from "./dom-utils";

const REGIONS = ["header", "main", "footer"];
const REGION_LABEL = { header: "Header · shared on all pages", main: "This page", footer: "Footer · shared on all pages" };
const regionEl = (r) => document.querySelector(`[data-cms-region="${r}"]`);
const regionOf = (el) => el?.closest?.("[data-cms-region]")?.dataset.cmsRegion || null;

// Tags that make an element a "container" rather than editable text.
const BLOCK_TAGS = new Set(["DIV", "P", "SECTION", "ARTICLE", "UL", "OL", "LI", "H1", "H2", "H3", "H4", "H5", "H6", "NAV", "HEADER",
  "FOOTER", "FORM", "TABLE", "TR", "TD", "TH", "FIGURE", "BLOCKQUOTE", "ASIDE", "IMG", "svg", "SVG", "INPUT", "TEXTAREA", "SELECT",
  "VIDEO", "IFRAME", "LABEL", "DL", "MAIN", "FIELDSET"]);
const NEVER_TEXT = new Set(["SECTION", "ARTICLE", "UL", "OL", "NAV", "HEADER", "FOOTER", "FORM", "TABLE", "MAIN", "SELECT", "INPUT", "TEXTAREA"]);

function isTextEditable(el) {
  if (!el || el.nodeType !== 1 || NEVER_TEXT.has(el.tagName) || el.closest("svg")) return false;
  if (!el.textContent.trim()) return false;
  for (const d of el.querySelectorAll("*")) if (BLOCK_TAGS.has(d.tagName)) return false;
  return true;
}

// What should a click on `t` select?
function pickTarget(t) {
  const region = t.closest("[data-cms-region]");
  if (!region) return null;
  const svg = t.closest("svg");
  if (svg) return svg;
  if (t.tagName === "IMG") return t;
  let el = t;
  if (isTextEditable(el)) {
    while (el.parentElement && el.parentElement !== region && isTextEditable(el.parentElement)) el = el.parentElement;
  }
  return el === region ? null : el;
}

const describe = (el) => {
  const tag = el.tagName.toLowerCase();
  const cls = (el.getAttribute("class") || "").split(/\s+/).filter((c) => c && c !== "in" && c !== "open" && c !== "active")[0];
  return tag + (cls ? "." + cls : "");
};
const FRIENDLY = { h1: "Main heading", h2: "Heading", h3: "Sub-heading", h4: "Small heading", p: "Paragraph", a: "Link / button", img: "Image",
  li: "List item", section: "Section", svg: "Icon", button: "Button", span: "Text", em: "Text", b: "Bold text", small: "Small text",
  ul: "List", ol: "List", form: "Form", label: "Form label", input: "Form field", textarea: "Form field" };

// Clean a region for saving: drop everything the editor or the site scripts added at runtime.
function cleanHTML(region) {
  const c = region.cloneNode(true);
  c.querySelectorAll("[contenteditable]").forEach((e) => e.removeAttribute("contenteditable"));
  c.querySelectorAll("[spellcheck]").forEach((e) => e.removeAttribute("spellcheck"));
  c.querySelectorAll(".reveal.in").forEach((e) => e.classList.remove("in"));
  c.querySelectorAll(".acc-item.open").forEach((e) => e.classList.remove("open"));
  c.querySelectorAll("[data-cms-active]").forEach((e) => {
    e.classList.remove("active");
    e.removeAttribute("aria-current");
    e.removeAttribute("data-cms-active");
  });
  c.querySelectorAll('[class=""]').forEach((e) => e.removeAttribute("class"));
  return c.innerHTML;
}

const prepRuntime = (root) => {
  if (root.nodeType !== 1) return;
  if (root.classList.contains("reveal")) root.classList.add("in");
  root.querySelectorAll(".reveal").forEach((e) => e.classList.add("in"));
};
const cleanOuter = (node) => { const d = document.createElement("div"); d.appendChild(node.cloneNode(true)); return cleanHTML(d); };

function placeCaret(x, y) {
  let r = document.caretRangeFromPoint?.(x, y);
  if (!r && document.caretPositionFromPoint) {
    const p = document.caretPositionFromPoint(x, y);
    if (p) { r = document.createRange(); r.setStart(p.offsetNode, p.offset); }
  }
  if (r) { const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
}

const htmlToNodes = (html) => {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return [...t.content.childNodes];
};

export default function CmsEditor({ page }) {
  const [, force] = useReducer((x) => x + 1, 0);
  const sel = useRef(null);         // selected element
  const editing = useRef(null);     // element currently contentEditable
  const before = useRef(null);      // snapshot taken before the current edit
  const base = useRef({});          // last saved clean HTML per region
  const undo = useRef([]);
  const redo = useRef([]);
  const hoverBox = useRef(null);
  const selBox = useRef(null);
  const selTag = useRef(null);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const [modal, setModal] = useState(null); // {type:'html'|'sections'|'media', ...}
  const [mega, setMega] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const flash = useCallback((msg, err) => {
    setToast({ msg, err });
    clearTimeout(flash.t);
    flash.t = setTimeout(() => setToast(null), err ? 5000 : 2200);
  }, []);

  /* ---------- snapshots / undo ---------- */
  const snap = () => Object.fromEntries(REGIONS.map((r) => [r, regionEl(r)?.innerHTML ?? ""]));
  const checkDirty = () => {
    const d = REGIONS.some((r) => regionEl(r) && cleanHTML(regionEl(r)) !== base.current[r]);
    setDirty(d);
    return d;
  };
  const commit = (b) => {
    const now = snap();
    if (REGIONS.some((r) => now[r] !== b[r])) {
      undo.current.push(b);
      if (undo.current.length > 80) undo.current.shift();
      redo.current = [];
    }
    checkDirty();
    force();
  };
  const restore = (s) => {
    stopEditing(false);
    REGIONS.forEach((r) => { const el = regionEl(r); if (el) el.innerHTML = s[r]; });
    select(null);
    checkDirty();
  };
  const doUndo = () => { if (!undo.current.length) return; stopEditing(); const s = undo.current.pop(); redo.current.push(snap()); restore(s); force(); };
  const doRedo = () => { if (!redo.current.length) return; stopEditing(); const s = redo.current.pop(); undo.current.push(snap()); restore(s); force(); };

  // Run a change to the page as one undo step.
  const change = (fn) => {
    stopEditing();
    const b = snap();
    fn();
    commit(b);
  };

  /* ---------- selection + text editing ---------- */
  function stopEditing(record = true) {
    const el = editing.current;
    if (!el) return;
    el.removeAttribute("contenteditable");
    el.removeAttribute("spellcheck");
    editing.current = null;
    if (record && before.current) commit(before.current);
    before.current = null;
  }

  function select(el, point) {
    if (editing.current && editing.current !== el) stopEditing();
    sel.current = el;
    if (el && isTextEditable(el) && editing.current !== el) {
      before.current = snap();
      el.setAttribute("contenteditable", "true");
      el.setAttribute("spellcheck", "true");
      editing.current = el;
      el.focus({ preventScroll: true });
      if (point) placeCaret(point.x, point.y);
    }
    if (el?.matches?.(".acc-q")) el.closest(".acc-item")?.classList.add("open");
    force();
  }

  /* ---------- mount: events, overlays ---------- */
  useEffect(() => {
    document.body.classList.add("loaded", "cms-editing");
    REGIONS.forEach((r) => { const el = regionEl(r); if (el) { prepRuntime(el); base.current[r] = cleanHTML(el); } });

    const inUI = (t) => t.closest?.("#cms-editor, .cmsx-modal-bg");
    const onOver = (e) => {
      if (inUI(e.target)) return;
      const el = pickTarget(e.target);
      const box = hoverBox.current;
      if (!el || el === sel.current) { box.style.display = "none"; box.dataset.el = ""; return; }
      box._el = el;
      box.style.display = "block";
    };
    const onDown = (e) => {
      if (inUI(e.target)) return;
      if (!e.target.closest("[data-cms-region]")) return;
      if (editing.current && editing.current.contains(e.target)) return; // let the caret move
      e.preventDefault();
    };
    const onClick = (e) => {
      if (inUI(e.target)) return;
      if (!e.target.closest("[data-cms-region]")) return;
      e.preventDefault();
      e.stopPropagation();
      if (editing.current && editing.current.contains(e.target)) return;
      select(pickTarget(e.target), { x: e.clientX, y: e.clientY });
    };
    const onSubmit = (e) => e.preventDefault();
    const onKey = (e) => {
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key.toLowerCase() === "s") { e.preventDefault(); document.getElementById("cms-save")?.click(); return; }
      if (inUI(e.target)) return;
      if (e.key === "Escape") { stopEditing(); select(null); return; }
      if (editing.current) {
        if (e.key === "Enter") { e.preventDefault(); document.execCommand("insertLineBreak"); }
        return;
      }
      if (mod && e.key.toLowerCase() === "z") { e.preventDefault(); e.shiftKey ? doRedo() : doUndo(); }
      if (mod && e.key.toLowerCase() === "y") { e.preventDefault(); doRedo(); }
    };
    const onPaste = (e) => {
      if (!editing.current || !editing.current.contains(e.target)) return;
      e.preventDefault();
      document.execCommand("insertText", false, e.clipboardData.getData("text/plain"));
    };
    const onInput = () => { if (editing.current) setDirty(true); };
    const onUnload = (e) => {
      if (REGIONS.some((r) => regionEl(r) && cleanHTML(regionEl(r)) !== base.current[r])) { e.preventDefault(); e.returnValue = ""; }
    };

    document.addEventListener("mouseover", onOver, true);
    document.addEventListener("mousedown", onDown, true);
    document.addEventListener("click", onClick, true);
    document.addEventListener("submit", onSubmit, true);
    document.addEventListener("keydown", onKey, true);
    document.addEventListener("paste", onPaste, true);
    document.addEventListener("input", onInput, true);
    addEventListener("beforeunload", onUnload);

    // keep the outline boxes glued to their elements while scrolling / typing
    let raf;
    const place = (box, el) => {
      if (!box) return;
      if (!el || !el.isConnected) { box.style.display = "none"; return; }
      const r = el.getBoundingClientRect();
      if (!r.width && !r.height) { box.style.display = "none"; return; }
      box.style.display = "block";
      box.style.left = r.left - 3 + "px"; box.style.top = r.top - 3 + "px";
      box.style.width = r.width + 6 + "px"; box.style.height = r.height + 6 + "px";
    };
    const loop = () => {
      place(selBox.current, sel.current);
      if (hoverBox.current?._el && hoverBox.current.style.display !== "none") place(hoverBox.current, hoverBox.current._el);
      if (selTag.current && sel.current) selTag.current.textContent = describe(sel.current);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("mouseover", onOver, true);
      document.removeEventListener("mousedown", onDown, true);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("submit", onSubmit, true);
      document.removeEventListener("keydown", onKey, true);
      document.removeEventListener("paste", onPaste, true);
      document.removeEventListener("input", onInput, true);
      removeEventListener("beforeunload", onUnload);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { document.body.classList.toggle("cms-show-mega", mega); }, [mega]);
  useEffect(() => { document.body.classList.toggle("menu-open", mobileMenu); }, [mobileMenu]);

  /* ---------- save ---------- */
  const save = async () => {
    stopEditing();
    setSaving(true);
    try {
      const main = regionEl("main");
      if (main) syncToc(main);
      const out = Object.fromEntries(REGIONS.map((r) => [r, regionEl(r) ? cleanHTML(regionEl(r)) : base.current[r]]));
      if (out.main !== base.current.main) {
        await api("page?path=" + encodeURIComponent(page.path), { method: "PUT", body: { html: out.main } });
      }
      const lay = {};
      if (out.header !== base.current.header) lay.header = out.header;
      if (out.footer !== base.current.footer) lay.footer = out.footer;
      if (Object.keys(lay).length) await api("layout", { method: "PUT", body: lay });
      base.current = out;
      setDirty(false);
      flash("Saved ✓ — live on the website now");
    } catch (e) {
      flash(e.message, true);
    }
    setSaving(false);
  };

  const exit = () => {
    if (dirty && !confirm("You have unsaved changes. Leave without saving?")) return;
    base.current = Object.fromEntries(REGIONS.map((r) => [r, regionEl(r) ? cleanHTML(regionEl(r)) : ""])); // silence beforeunload
    location.href = page.path;
  };

  /* ---------- element actions ---------- */
  const el = sel.current && sel.current.isConnected ? sel.current : null;
  const region = el ? regionOf(el) : null;
  const regionRoot = region ? regionEl(region) : null;

  const topSection = (node) => {
    if (!node) return null;
    const main = regionEl("main");
    if (!main || !main.contains(node)) return null;
    while (node.parentElement && node.parentElement !== main) node = node.parentElement;
    return node.parentElement === main ? node : null;
  };

  const duplicate = () => change(() => {
    const c = el.cloneNode(true);
    c.removeAttribute("contenteditable");
    c.querySelectorAll("[contenteditable]").forEach((x) => x.removeAttribute("contenteditable"));
    el.after(c);
    sel.current = c;
  });
  const remove = () => {
    if (!confirm(`Delete this ${FRIENDLY[el.tagName.toLowerCase()] || "element"}?`)) return;
    change(() => el.remove());
    select(null);
  };
  const move = (dir) => change(() => {
    if (dir < 0 && el.previousElementSibling) el.previousElementSibling.before(el);
    if (dir > 0 && el.nextElementSibling) el.nextElementSibling.after(el);
    el.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });
  const toggleHidden = () => change(() => { el.hidden = !el.hidden; });
  const setAttr = (name, val) => {
    if (!el) return;
    if (val === "" || val == null || val === false) el.removeAttribute(name);
    else el.setAttribute(name, val === true ? "" : val);
    setDirty(true);
    force();
  };
  // inputs: snapshot on focus, record one undo step on blur
  const fieldProps = {
    onFocus: () => { before.current = before.current || snap(); },
    onBlur: () => { if (before.current && !editing.current) { commit(before.current); before.current = null; } },
  };

  const insertAfter = (html, target) => change(() => {
    const nodes = htmlToNodes(html);
    const anchor = target || null;
    if (anchor) anchor.after(...nodes);
    else regionEl("main").append(...nodes);
    nodes.forEach(prepRuntime);
    const first = nodes.find((n) => n.nodeType === 1);
    sel.current = first || null;
    first?.scrollIntoView({ block: "center", behavior: "smooth" });
  });

  const QUICK = {
    Text: '<p>Write your text here.</p>',
    Heading: "<h2>New heading</h2>",
    Button: '<a href="/contact" class="btn btn-primary magnetic">Button text <i class="arr">→</i></a>',
    Image: '<img src="/assets/logo-mark.png" alt="" style="max-width:100%;height:auto;border-radius:16px">',
  };
  const BLANK_SECTION =
    '<section class="sec"><div class="container"><p class="kicker mono">New section</p><h2 class="sec-title">Your heading here</h2>' +
    "<p>Write a few lines about this section. Click any text to change it.</p></div></section>";

  const fmt = (cmd, arg) => { document.execCommand(cmd, false, arg); setDirty(true); };
  const fmtLink = () => {
    const s = getSelection();
    const a = s.anchorNode && (s.anchorNode.nodeType === 1 ? s.anchorNode : s.anchorNode.parentElement)?.closest("a");
    const url = prompt("Link URL (e.g. /contact or https://…). Leave empty to remove the link.", a?.getAttribute("href") || "");
    if (url === null) return;
    if (a && editing.current?.contains(a)) { url ? a.setAttribute("href", url) : a.replaceWith(...a.childNodes); setDirty(true); return; }
    if (!url) return fmt("unlink");
    if (s.isCollapsed) return alert("First select (highlight) the words you want to turn into a link.");
    fmt("createLink", url);
  };

  /* ---------- render ---------- */
  const tag = el?.tagName.toLowerCase();
  const link = el && (el.tagName === "A" ? el : el.closest("a"));
  const videoCard = el && el.closest("[data-video]");
  const crumbs = [];
  if (el) { let n = el; while (n && n !== regionRoot && n.nodeType === 1) { crumbs.unshift(n); n = n.parentElement; } }
  const sectionOfSel = topSection(el);

  return (
    <div id="cms-editor" data-cms-ui="">
      <style dangerouslySetInnerHTML={{ __html: SHARED_CSS + EDITOR_CSS }} />
      <div ref={hoverBox} className="cms-box cms-hover" style={{ display: "none" }} />
      <div ref={selBox} className="cms-box cms-sel" style={{ display: "none" }}><span ref={selTag} className="cms-tag" /></div>

      {el && (
        <aside className="cms-panel">
          <div className="cms-panel-head">
            <div>
              <span className={"cms-region" + (region !== "main" ? " shared" : "")}>{REGION_LABEL[region]}</span>
              <div style={{ fontWeight: 700, fontSize: 15, marginTop: 6 }}>{FRIENDLY[tag] || tag}</div>
              <div className="cms-crumbs">
                {crumbs.map((c, i) => (
                  <button key={i} className={c === el ? "on" : ""} onClick={() => select(c)} title="Select this">{describe(c)}</button>
                ))}
              </div>
            </div>
            <button className="cmsx-x" onClick={() => select(null)} aria-label="Close">×</button>
          </div>
          <div className="cms-panel-body">
            {editing.current === el && (
              <>
                <p className="cms-help">✍️ Type directly on the page. <b>Enter</b> = new line. Press <b>Esc</b> when done.</p>
                <div className="cms-fmt">
                  <button className="cmsx-btn sm" onMouseDown={(e) => e.preventDefault()} onClick={() => fmt("bold")}><b>B</b></button>
                  <button className="cmsx-btn sm" onMouseDown={(e) => e.preventDefault()} onClick={() => fmt("italic")}><i>I</i></button>
                  <button className="cmsx-btn sm" onMouseDown={(e) => e.preventDefault()} onClick={fmtLink}>🔗 Link</button>
                  <button className="cmsx-btn sm" onMouseDown={(e) => e.preventDefault()} onClick={() => fmt("removeFormat")}>Clear style</button>
                </div>
              </>
            )}

            {tag === "img" && (
              <>
                <span className="cmsx-label">Image</span>
                <img className="cms-img-prev" src={el.getAttribute("src")} alt="" />
                <button className="cmsx-btn primary" style={{ width: "100%" }} onClick={() => setModal({ type: "media" })}>Change image</button>
                <span className="cmsx-label">Image address</span>
                <input className="cmsx-input" {...fieldProps} value={el.getAttribute("src") || ""} onChange={(e) => setAttr("src", e.target.value)} />
                <span className="cmsx-label">Alt text (for Google & screen readers)</span>
                <input className="cmsx-input" {...fieldProps} value={el.getAttribute("alt") || ""} onChange={(e) => setAttr("alt", e.target.value)} />
              </>
            )}

            {link && (
              <>
                <span className="cmsx-label">{link === el ? "Link goes to" : "This is inside a link that goes to"}</span>
                <input className="cmsx-input" {...fieldProps} value={link.getAttribute("href") || ""} placeholder="/contact or https://…"
                  onChange={(e) => { link.setAttribute("href", e.target.value); setDirty(true); force(); }} />
                {link.hasAttribute("data-wa") && <p className="cmsx-muted" style={{ marginTop: 6 }}>WhatsApp button — the number comes from Admin → Settings.</p>}
                <label className="cms-check">
                  <input type="checkbox" checked={link.getAttribute("target") === "_blank"} onChange={(e) => change(() => {
                    if (e.target.checked) { link.setAttribute("target", "_blank"); link.setAttribute("rel", "noopener"); }
                    else { link.removeAttribute("target"); link.removeAttribute("rel"); }
                  })} /> Open in a new tab
                </label>
                {link !== el && <button className="cmsx-btn sm" style={{ marginTop: 8 }} onClick={() => select(link)}>Select the whole link</button>}
              </>
            )}

            {videoCard && (
              <>
                <span className="cmsx-label">Video link</span>
                <input className="cmsx-input" {...fieldProps} value={videoCard.getAttribute("data-video") || ""} placeholder="https://youtu.be/… or /media/my-video.mp4"
                  onChange={(e) => { videoCard.setAttribute("data-video", e.target.value.trim()); setDirty(true); force(); }} />
                <p className="cmsx-muted" style={{ marginTop: 6 }}>
                  Paste a YouTube link (normal video or Shorts). For your own video file, upload it in Admin → Media and paste its link here.
                  Leave empty to show “Video coming soon”. The video plays on the live site after you save.
                </p>
                {videoCard !== el && <button className="cmsx-btn sm" style={{ marginTop: 4 }} onClick={() => select(videoCard)}>Select the whole video card</button>}
              </>
            )}

            {tag === "svg" && (
              <p className="cms-help" style={{ marginTop: 4 }}>This is an icon. To use a different icon, click <b>Edit HTML</b> and paste new SVG code (for example from heroicons.com or lucide.dev).</p>
            )}

            <span className="cmsx-label">Actions</span>
            <div className="cms-actions">
              <button className="cmsx-btn" onClick={duplicate}>⧉ Duplicate</button>
              <button className="cmsx-btn danger" onClick={remove}>🗑 Delete</button>
              <button className="cmsx-btn" disabled={!el.previousElementSibling} onClick={() => move(-1)}>↑ Move up</button>
              <button className="cmsx-btn" disabled={!el.nextElementSibling} onClick={() => move(1)}>↓ Move down</button>
              <button className="cmsx-btn" onClick={toggleHidden}>{el.hidden ? "👁 Show on site" : "🙈 Hide on site"}</button>
              <button className="cmsx-btn" onClick={() => { stopEditing(); setModal({ type: "html", target: "el" }); }}>{"</>"} Edit HTML</button>
              {el.parentElement && el.parentElement !== regionRoot && (
                <button className="cmsx-btn" style={{ gridColumn: "span 2" }} onClick={() => select(el.parentElement)}>⬆ Select the box around this</button>
              )}
            </div>

            <span className="cmsx-label">Add below this</span>
            <div className="cms-fmt">
              {Object.keys(QUICK).map((k) => (
                <button key={k} className="cmsx-btn sm" onClick={() => { insertAfter(QUICK[k], el); if (k === "Image") setTimeout(() => setModal({ type: "media" }), 50); }}>+ {k}</button>
              ))}
            </div>

            {region === "main" && sectionOfSel && (
              <>
                <span className="cmsx-label">Section</span>
                <div className="cms-actions">
                  <button className="cmsx-btn" onClick={() => select(sectionOfSel)}>Select whole section</button>
                  <button className="cmsx-btn" onClick={() => setModal({ type: "sections", after: sectionOfSel })}>+ Add section after</button>
                </div>
              </>
            )}

            <details>
              <summary>Advanced (class, id, style)</summary>
              {["class", "id", "style"].map((a) => (
                <div key={a}>
                  <span className="cmsx-label">{a}</span>
                  <input className="cmsx-input" {...fieldProps} value={el.getAttribute(a) || ""} onChange={(e) => setAttr(a, e.target.value)} />
                </div>
              ))}
            </details>
          </div>
        </aside>
      )}

      <div className="cms-bar">
        <div className="cms-title">{page.title}<small>{page.path}{!page.published && " · draft"}</small></div>
        <span className="sep" />
        <button onClick={doUndo} disabled={!undo.current.length} title="Undo (Ctrl/⌘+Z)">↶ Undo</button>
        <button onClick={doRedo} disabled={!redo.current.length} title="Redo (Ctrl/⌘+Shift+Z)">↷ Redo</button>
        <span className="sep" />
        <button onClick={() => setModal({ type: "sections", after: sectionOfSel || null })}>+ Add section</button>
        <button onClick={() => { stopEditing(); setModal({ type: "html", target: "main" }); }}>{"</>"} Page HTML</button>
        <button onClick={() => setMega((v) => !v)} title="Keep the Services mega menu open so you can edit it">{mega ? "Hide" : "Show"} menu</button>
        <button onClick={() => setMobileMenu((v) => !v)} title="Open the mobile menu so you can edit it">{mobileMenu ? "Close" : "Open"} mobile menu</button>
        <a href={"/admin/pages?open=" + encodeURIComponent(page.path)} onClick={(e) => { if (dirty && !confirm("Unsaved changes will be lost. Continue?")) e.preventDefault(); else base.current = {}; }}>⚙ SEO</a>
        <span className="sep" />
        <button onClick={exit}>Exit</button>
        <button id="cms-save" className={"save" + (dirty ? " dirty" : "")} onClick={save} disabled={saving}>
          {saving ? "Saving…" : dirty ? "● Save changes" : "Saved"}
        </button>
      </div>

      {toast && <div className={"cmsx-toast" + (toast.err ? " err" : "")}>{toast.msg}</div>}

      {modal?.type === "media" && (
        <MediaPicker
          onClose={() => setModal(null)}
          onPick={(url) => {
            const target = sel.current?.tagName === "IMG" ? sel.current : null;
            if (target) change(() => { target.setAttribute("src", url); target.removeAttribute("srcset"); });
            setModal(null);
          }}
        />
      )}

      {modal?.type === "html" && (
        <HtmlModal
          target={modal.target}
          el={modal.target === "el" ? el : null}
          onClose={() => setModal(null)}
          onApply={(html, which) => {
            if (which === "el") {
              change(() => {
                const nodes = htmlToNodes(html);
                el.replaceWith(...nodes);
                nodes.forEach(prepRuntime);
                sel.current = nodes.find((n) => n.nodeType === 1) || null;
              });
            } else {
              change(() => { const r = regionEl(which); r.innerHTML = html; prepRuntime(r); sel.current = null; });
            }
            setModal(null);
          }}
        />
      )}

      {modal?.type === "sections" && (
        <SectionLibrary
          onClose={() => setModal(null)}
          onBlank={() => { insertAfter(BLANK_SECTION, modal.after); setModal(null); }}
          onPick={(html) => { insertAfter(html, modal.after); setModal(null); }}
        />
      )}
    </div>
  );
}

function HtmlModal({ target, el, onClose, onApply }) {
  const [which, setWhich] = useState(target === "el" ? "el" : "main");
  const initial = (w) => (w === "el" ? cleanOuter(el) : cleanHTML(regionEl(w)));
  const [code, setCode] = useState(() => initial(which));
  const switchTo = (w) => { setWhich(w); setCode(initial(w)); };
  return (
    <Modal
      title={which === "el" ? "Edit HTML of selected element" : `Edit HTML · ${REGION_LABEL[which]}`}
      onClose={onClose}
      wide
      footer={<>
        <button className="cmsx-btn" onClick={onClose}>Cancel</button>
        <button className="cmsx-btn primary" onClick={() => onApply(code, which)}>Apply</button>
      </>}
    >
      {target !== "el" && (
        <div className="cms-fmt" style={{ marginBottom: 10 }}>
          {REGIONS.map((r) => <button key={r} className={"cmsx-btn sm" + (which === r ? " primary" : "")} onClick={() => switchTo(r)}>{r === "main" ? "This page" : r}</button>)}
        </div>
      )}
      <p className="cmsx-muted" style={{ marginTop: 0 }}>
        Advanced: change anything here. Changes show on the page when you click Apply — then click <b>Save</b>. You can always Undo.
      </p>
      <textarea className="cmsx-textarea" value={code} onChange={(e) => setCode(e.target.value)} spellCheck={false}
        onKeyDown={(e) => {
          if (e.key === "Tab") {
            e.preventDefault();
            const t = e.target, s = t.selectionStart;
            setCode(code.slice(0, s) + "  " + code.slice(t.selectionEnd));
            requestAnimationFrame(() => { t.selectionStart = t.selectionEnd = s + 2; });
          }
        }} />
    </Modal>
  );
}

function SectionLibrary({ onClose, onPick, onBlank }) {
  const [list, setList] = useState(null);
  const [q, setQ] = useState("");
  const [err, setErr] = useState("");
  useEffect(() => { api("sections").then((r) => setList(r.sections)).catch((e) => setErr(e.message)); }, []);
  const shown = (list || []).filter((s) => !q || (s.label + " " + s.pageTitle + " " + s.page + " " + s.cls).toLowerCase().includes(q.toLowerCase()));
  return (
    <Modal title="Add a section" onClose={onClose} wide>
      <p className="cmsx-muted" style={{ marginTop: 0 }}>Copy any section from any page of your website, then change its text and images. Or start with a simple blank section.</p>
      <div className="cmsx-url-row" style={{ marginTop: 0, marginBottom: 12 }}>
        <input className="cmsx-input" placeholder="Search sections (e.g. FAQ, pricing, testimonials, CTA)…" value={q} onChange={(e) => setQ(e.target.value)} autoFocus />
        <button className="cmsx-btn primary" onClick={onBlank}>+ Blank section</button>
      </div>
      {err && <p className="cmsx-err">{err}</p>}
      {!list ? <p className="cmsx-muted">Loading sections…</p> : (
        <div className="cms-sec-list" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {shown.map((s, i) => (
            <div key={i} className="cms-sec-item" style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "center", border: "1px solid #eee", borderRadius: 10, padding: "9px 11px" }}>
              <div style={{ minWidth: 0 }}>
                <b style={{ display: "block", fontSize: 13 }}>{s.label}</b>
                <small style={{ color: "#7a7385" }}>from {s.pageTitle?.split("|")[0]} · {s.page} · section {s.index + 1}</small>
              </div>
              <button className="cmsx-btn sm primary" onClick={() => onPick(s.html)}>Insert</button>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
}
