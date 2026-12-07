"use client";
import { useEffect, useState } from "react";
import { api } from "@/components/cms/upload";
import { Head, ago } from "@/components/cms/admin/ui";

export default function Dashboard() {
  const [s, setS] = useState(null);
  const [err, setErr] = useState("");
  useEffect(() => { api("stats").then(setS).catch((e) => setErr(e.message)); }, []);

  if (err) return <p className="cmsx-err">{err}</p>;
  if (!s) return <p className="cmsx-muted">Loading…</p>;

  return (
    <>
      <Head title="Namaste 👋" sub="Here's your website at a glance. Everything on the site can be changed from here." />

      <div className="stats">
        <a className="stat" href="/admin/leads"><small>Leads</small><b>{s.leads}</b><span className={s.unread ? "hot" : ""}>{s.unread ? `${s.unread} new` : "all read"}</span></a>
        <a className="stat" href="/admin/pages"><small>Pages</small><b>{s.pages}</b><span>{s.drafts ? `${s.drafts} drafts` : "all live"}</span></a>
        <a className="stat" href="/admin/pages?type=blog"><small>Blog posts</small><b>{s.blog}</b><span>articles</span></a>
        <a className="stat" href="/admin/pages?type=service"><small>Services</small><b>{s.services}</b><span>service pages</span></a>
        <a className="stat" href="/admin/media"><small>Media</small><b>{s.media}</b><span>uploaded files</span></a>
      </div>

      <div className="card">
        <h2>Quick actions</h2>
        <p className="sub">The most common things you'll do.</p>
        <div className="quick">
          <a href="/?cms-edit=1"><i>✎</i><span><b>Edit the home page</b><small>Click on any text or image</small></span></a>
          <a href="/admin/pages?new=page"><i>＋</i><span><b>Add a new page</b><small>Blank, or copy an existing one</small></span></a>
          <a href="/admin/pages?new=blog"><i>✍</i><span><b>Write a blog post</b><small>Appears on the blog page</small></span></a>
          <a href="/admin/pages?new=service"><i>◆</i><span><b>Add a service page</b><small>Copy a service layout</small></span></a>
          <a href="/admin/header-footer"><i>☰</i><span><b>Menu, header & footer</b><small>Shared on all pages</small></span></a>
          <a href="/admin/settings"><i>☏</i><span><b>WhatsApp, theme & code</b><small>Site-wide settings</small></span></a>
        </div>
      </div>

      <div className="grid2" style={{ marginTop: 16 }}>
        <div className="card">
          <h2>Latest leads</h2>
          <p className="sub">Enquiries from your contact and academy forms.</p>
          {!s.recentLeads.length ? <p className="empty">No leads yet. They'll appear here when someone fills a form on your site.</p> : (
            <table className="tbl"><tbody>
              {s.recentLeads.map((l) => (
                <tr key={l.id} className={l.read ? "" : "unread"}>
                  <td className="t-title"><b>{l.fields?.name || "—"}</b><small>{l.fields?.phone || l.fields?.email}</small></td>
                  <td className="hide-sm">{l.fields?.needs || l.fields?.service || l.fields?.interest || l.fields?.query || ({ ctForm: "Contact form", queryForm: "Academy form", joinForm: "Jobs / courses form" }[l.form] || l.form)}</td>
                  <td style={{ textAlign: "right", color: "var(--muted)", whiteSpace: "nowrap" }}>{ago(l.createdAt)}</td>
                </tr>
              ))}
            </tbody></table>
          )}
          <p style={{ marginBottom: 0 }}><a href="/admin/leads">See all leads →</a></p>
        </div>
        <div className="card">
          <h2>Recently edited</h2>
          <p className="sub">Jump back into a page.</p>
          <table className="tbl"><tbody>
            {s.recentPages.map((p) => (
              <tr key={p.path}>
                <td className="t-title"><b>{p.title?.split("|")[0]}</b><small>{p.path}</small></td>
                <td style={{ textAlign: "right" }}>
                  <a className="cmsx-btn sm" href={p.path + "?cms-edit=1"}>✎ Edit</a>
                </td>
              </tr>
            ))}
          </tbody></table>
        </div>
      </div>
    </>
  );
}
