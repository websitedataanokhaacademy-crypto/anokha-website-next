"use client";
import { useEffect, useMemo, useState } from "react";
import { api } from "@/components/cms/upload";
import { Head, useToast, fmtDate, ago } from "@/components/cms/admin/ui";

const FORM_LABEL = { ctForm: "Contact / audit", queryForm: "Academy query", joinForm: "Jobs / courses / consulting", callForm: "Strategy call popup" };
const waLink = (phone) => {
  let d = String(phone || "").replace(/\D/g, "");
  if (d.length === 10) d = "91" + d;
  return d ? "https://wa.me/" + d : null;
};

export default function Leads() {
  const [leads, setLeads] = useState(null);
  const [filter, setFilter] = useState("all");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(null);
  const [toast, toastNode] = useToast();

  const load = () => api("leads").then((r) => setLeads(r.leads)).catch((e) => toast(e.message, true));
  useEffect(() => { load(); }, []);

  const shown = useMemo(() => (leads || []).filter((l) =>
    (filter === "all" || (filter === "new" ? !l.read : l.form === filter)) &&
    (!q || JSON.stringify(l.fields).toLowerCase().includes(q.toLowerCase()))), [leads, filter, q]);

  const mark = async (ids, read) => { await api("leads", { method: "PATCH", body: { ids, patch: { read } } }); load(); };
  const remove = async (ids) => {
    if (!confirm(`Delete ${ids.length} lead${ids.length > 1 ? "s" : ""}? This can't be undone.`)) return;
    await api("leads", { method: "DELETE", body: { ids } }); setOpen(null); toast("Deleted"); load();
  };
  const toggle = (l) => {
    setOpen(open === l.id ? null : l.id);
    if (!l.read) mark([l.id], true);
  };

  const exportCsv = () => {
    const keys = [...new Set(shown.flatMap((l) => Object.keys(l.fields || {})))];
    const cell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = [["date", "form", "page", ...keys].map(cell).join(","),
      ...shown.map((l) => [fmtDate(l.createdAt), FORM_LABEL[l.form] || l.form, l.page, ...keys.map((k) => l.fields?.[k])].map(cell).join(","))];
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["﻿" + rows.join("\n")], { type: "text/csv" }));
    a.download = `leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  const forms = [...new Set((leads || []).map((l) => l.form))];

  return (
    <>
      <Head title="Leads & enquiries" sub="Every form filled on your website is saved here.">
        <button className="cmsx-btn" disabled={!shown.length} onClick={exportCsv}>⬇ Export to Excel (CSV)</button>
        {leads?.some((l) => !l.read) && <button className="cmsx-btn" onClick={() => mark(leads.filter((l) => !l.read).map((l) => l.id), true)}>Mark all read</button>}
      </Head>

      <div className="tabs">
        <button className={filter === "all" ? "on" : ""} onClick={() => setFilter("all")}>All · {leads?.length ?? 0}</button>
        <button className={filter === "new" ? "on" : ""} onClick={() => setFilter("new")}>New · {leads?.filter((l) => !l.read).length ?? 0}</button>
        {forms.map((f) => <button key={f} className={filter === f ? "on" : ""} onClick={() => setFilter(f)}>{FORM_LABEL[f] || f}</button>)}
      </div>
      <div className="toolbar"><input className="cmsx-input" placeholder="Search name, phone, message…" value={q} onChange={(e) => setQ(e.target.value)} /></div>

      <div className="card" style={{ padding: 0 }}>
        {!leads ? <p className="empty">Loading…</p> : !shown.length ? <p className="empty">No leads yet. When someone fills the contact or academy form, it appears here.</p> : (
          <div className="tbl-wrap"><table className="tbl">
            <thead><tr><th>Name</th><th>Contact</th><th className="hide-sm">Interested in</th><th className="hide-sm">Received</th><th /></tr></thead>
            <tbody>
              {shown.map((l) => (
                <FragmentRow key={l.id} l={l} open={open === l.id} onToggle={() => toggle(l)} onMark={mark} onDelete={remove} />
              ))}
            </tbody>
          </table></div>
        )}
      </div>
      {toastNode}
    </>
  );
}

function FragmentRow({ l, open, onToggle, onMark, onDelete }) {
  const f = l.fields || {};
  const wa = waLink(f.phone);
  return (
    <>
      <tr className={l.read ? "" : "unread"} style={{ cursor: "pointer" }} onClick={onToggle}>
        <td className="t-title"><b>{!l.read && "● "}{[f.name, f.lastName].filter(Boolean).join(" ") || "—"}</b><small>{FORM_LABEL[l.form] || l.form}</small></td>
        <td>{f.phone}<br /><small className="cmsx-muted">{f.email}</small></td>
        <td className="hide-sm">{f.needs || f.service || f.interest || f.query || f.business || "—"}</td>
        <td className="hide-sm" style={{ whiteSpace: "nowrap", color: "var(--muted)" }}>{ago(l.createdAt)}</td>
        <td><div className="acts" onClick={(e) => e.stopPropagation()}>
          {wa && <a className="cmsx-btn sm primary" href={wa} target="_blank" rel="noopener">WhatsApp</a>}
          {f.phone && <a className="cmsx-btn sm" href={"tel:" + f.phone}>Call</a>}
        </div></td>
      </tr>
      {open && (
        <tr><td colSpan={5} style={{ background: "#fbfafd" }}>
          <dl className="lead-fields">
            {Object.entries(f).map(([k, v]) => <FragmentKV key={k} k={k} v={v} />)}
            <FragmentKV k="page" v={l.page} />
            <FragmentKV k="received" v={fmtDate(l.createdAt)} />
          </dl>
          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
            {f.email && <a className="cmsx-btn sm" href={"mailto:" + f.email}>Email</a>}
            <button className="cmsx-btn sm" onClick={() => onMark([l.id], !l.read)}>Mark as {l.read ? "unread" : "read"}</button>
            <button className="cmsx-btn sm danger" onClick={() => onDelete([l.id])}>Delete</button>
          </div>
        </td></tr>
      )}
    </>
  );
}
const FragmentKV = ({ k, v }) => (v ? <><dt>{k}</dt><dd>{v}</dd></> : null);
