// Small DOM helpers shared by the visual editor and the admin panel (browser only).
export const slugify = (s) =>
  String(s).toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").slice(0, 70);

// Blog posts: rebuild the "In this article" list from the article's <h2> headings, so it never goes stale.
export function syncToc(root) {
  const art = root.querySelector("article.article");
  const ol = root.querySelector(".toc ol");
  if (!art || !ol) return false;
  const used = new Set();
  ol.replaceChildren(...[...art.querySelectorAll("h2")].map((h) => {
    let id = h.id || slugify(h.textContent) || "section";
    while (used.has(id)) id += "-2";
    used.add(id);
    h.id = id;
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = "#" + id;
    a.textContent = h.textContent.trim();
    li.append(a);
    return li;
  }));
  return true;
}
