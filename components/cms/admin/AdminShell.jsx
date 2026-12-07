"use client";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

const NAV = [
  { grp: "Overview" },
  { href: "/admin", label: "Dashboard", ic: "◧" },
  { grp: "Website" },
  { href: "/admin/pages", label: "All pages", ic: "▤" },
  { href: "/admin/pages?type=service", label: "Services", ic: "◆" },
  { href: "/admin/pages?type=blog", label: "Blog posts", ic: "✎" },
  { href: "/admin/header-footer", label: "Header & footer", ic: "☰" },
  { href: "/admin/media", label: "Media library", ic: "▣" },
  { grp: "Business" },
  { href: "/admin/leads", label: "Leads & enquiries", ic: "✉", leads: true },
  { grp: "System" },
  { href: "/admin/settings", label: "Settings", ic: "⚙" },
];

function Nav({ unread, onNav }) {
  const path = usePathname();
  const sp = useSearchParams();
  const type = sp.get("type");
  const isOn = (href) => {
    const [p, q] = href.split("?");
    if (p === "/admin") return path === "/admin";
    if (q) return path === p && q === "type=" + type;
    return path === p && (p !== "/admin/pages" || !type);
  };
  return (
    <nav className="ad-nav">
      {NAV.map((n, i) => n.grp ? <div key={i} className="grp">{n.grp}</div> : (
        <a key={n.href} href={n.href} className={isOn(n.href) ? "on" : ""} onClick={onNav}>
          <span className="ic">{n.ic}</span>{n.label}
          {n.leads && unread > 0 && <span className="pill">{unread}</span>}
        </a>
      ))}
    </nav>
  );
}

export default function AdminShell({ children, unread }) {
  const [open, setOpen] = useState(false);
  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    location.href = "/admin/login";
  };
  return (
    <div className={"ad-shell" + (open ? " nav-open" : "")}>
      <div className="ad-top">
        <b>Anokha Admin</b>
        <button onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      </div>
      <aside className="ad-side" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
        <a href="/admin" className="ad-brand">
          <img src="/assets/logo-mark.png" alt="" />
          <span><b>Anokha Academy</b><small>Website admin</small></span>
        </a>
        <Suspense fallback={null}><Nav unread={unread} onNav={() => setOpen(false)} /></Suspense>
        <div className="ad-side-foot">
          <a href="/" target="_blank" rel="noopener">↗ View website</a>
          <a href="/?cms-edit=1">✎ Edit home page visually</a>
          <button onClick={logout}>⎋ Log out</button>
        </div>
      </aside>
      <main className="ad-main">{children}</main>
    </div>
  );
}
