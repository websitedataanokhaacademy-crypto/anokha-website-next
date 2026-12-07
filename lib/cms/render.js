import { createElement } from "react";

// Header HTML is stored without an "active" nav item. This highlights the link for the current page
// (desktop nav gets aria-current too). data-cms-active lets the visual editor strip it again on save.
export function markActiveNav(header, nav) {
  if (!nav || !header) return header;
  const href = nav.startsWith("/") ? nav : nav === "home" ? "/" : "/" + nav;
  const h = href.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return header
    .replace(new RegExp(`<a href="${h}">`, "g"), `<a href="${href}" class="active" aria-current="page" data-cms-active="">`)
    .replace(new RegExp(`<a href="${h}" style="([^"]*)">`, "g"), `<a href="${href}" style="$1" class="active" data-cms-active="">`);
}

// Turns pasted head code (Google Analytics, Meta Pixel, site-verification tags...) into React elements
// so they can sit inside <head>. Supports <meta>, <link>, <script>, <style> and <noscript>.
const ATTR_MAP = { charset: "charSet", "http-equiv": "httpEquiv", crossorigin: "crossOrigin", referrerpolicy: "referrerPolicy", class: "className", nomodule: "noModule" };
function parseAttrs(src) {
  const attrs = {};
  const re = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
  let m;
  while ((m = re.exec(src))) {
    const name = m[1].toLowerCase();
    const val = m[2] ?? m[3] ?? m[4];
    attrs[ATTR_MAP[name] || name] = val === undefined ? true : val;
  }
  return attrs;
}
export function headElements(html) {
  if (!html) return [];
  const out = [];
  const re = /<(script|style|noscript)\b([^>]*)>([\s\S]*?)<\/\1\s*>|<(meta|link|base)\b([^>]*?)\/?>/gi;
  let m, i = 0;
  while ((m = re.exec(html))) {
    if (m[1]) {
      const tag = m[1].toLowerCase();
      const attrs = parseAttrs(m[2]);
      if (tag === "noscript") continue; // only valid with a body fallback; skip in <head>
      out.push(createElement(tag, { key: "h" + i++, ...attrs, ...(m[3].trim() ? { dangerouslySetInnerHTML: { __html: m[3] } } : {}) }));
    } else {
      out.push(createElement(m[4].toLowerCase(), { key: "h" + i++, ...parseAttrs(m[5]) }));
    }
  }
  return out;
}

// Safe JSON-LD: make sure the text can't close the <script> early.
export const jsonLdHtml = (s) => String(s || "").replace(/<\/(script)/gi, "<\\/$1");
