// Renders one CMS page: shared header + page content + shared footer, all from the content store.
import { markActiveNav, jsonLdHtml } from "@/lib/cms/render";
import CmsEditor from "@/components/cms/CmsEditor";

const contents = { display: "contents" };

export default function SitePage({ page, layout, admin, editing }) {
  return (
    <>
      {page.jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(page.jsonLd) }} />}
      <div data-cms-region="header" style={contents} dangerouslySetInnerHTML={{ __html: markActiveNav(layout.header, page.nav) }} />
      <main id="top" data-cms-region="main" dangerouslySetInnerHTML={{ __html: page.html }} />
      <div data-cms-region="footer" style={contents} dangerouslySetInnerHTML={{ __html: layout.footer }} />
      {admin && editing && (
        <CmsEditor
          page={{ path: page.path, title: page.title, published: page.published !== false, nav: page.nav || "" }}
        />
      )}
      {admin && !editing && <AdminBar page={page} />}
    </>
  );
}

// Small floating bar shown only to a logged-in admin on the live site.
function AdminBar({ page }) {
  const wrap = {
    position: "fixed", left: 16, bottom: 16, zIndex: 2147483000, display: "flex", gap: 6, padding: 6,
    background: "#16131d", borderRadius: 999, boxShadow: "0 10px 30px -8px rgba(0,0,0,.5)",
    font: "600 13px/1 Inter, system-ui, sans-serif",
  };
  const btn = { color: "#fff", textDecoration: "none", padding: "9px 14px", borderRadius: 999, background: "rgba(255,255,255,.08)" };
  return (
    <div id="cms-adminbar" style={wrap}>
      {page.published === false && <span style={{ ...btn, background: "#b45309" }}>Draft · only you can see this</span>}
      <a href={page.path + "?cms-edit=1"} style={{ ...btn, background: "#7b2cbf" }}>✎ Edit this page</a>
      <a href={"/admin/pages?open=" + encodeURIComponent(page.path)} style={btn}>Page settings</a>
      <a href="/admin" style={btn}>Admin</a>
    </div>
  );
}
