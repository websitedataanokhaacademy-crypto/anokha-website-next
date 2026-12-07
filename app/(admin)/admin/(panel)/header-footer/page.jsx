"use client";
import { useEffect, useState } from "react";
import { api } from "@/components/cms/upload";
import { Head, useToast, fmtDate } from "@/components/cms/admin/ui";

export default function HeaderFooter() {
  const [lay, setLay] = useState(null);
  const [hist, setHist] = useState(null);
  const [busy, setBusy] = useState(false);
  const [toast, toastNode] = useToast();

  const load = () => {
    api("layout").then((r) => setLay(r.layout)).catch((e) => toast(e.message, true));
    api("history?key=__layout").then((r) => setHist(r.history)).catch(() => {});
  };
  useEffect(load, []);

  const save = async () => {
    setBusy(true);
    try { await api("layout", { method: "PUT", body: { header: lay.header, footer: lay.footer } }); toast("Saved ✓ — updated on every page"); load(); }
    catch (e) { toast(e.message, true); }
    setBusy(false);
  };
  const restore = async (h) => {
    if (!confirm(`Restore header & footer from ${fmtDate(h.savedAt)}?`)) return;
    try { await api("layout", { method: "PUT", body: { header: h.header, footer: h.footer } }); toast("Restored ✓"); load(); }
    catch (e) { toast(e.message, true); }
  };

  return (
    <>
      <Head title="Header & footer" sub="The top menu, mega menu, mobile menu and footer are shared by every page.">
        <a className="cmsx-btn primary" href="/?cms-edit=1">✎ Edit visually</a>
      </Head>

      <div className="notice info">
        <b>Easiest way:</b> click <b>Edit visually</b>, then click any menu item, logo, footer link or social link to change it.
        Use <b>Show menu</b> in the editor bar to open the Services mega menu, and <b>Open mobile menu</b> for the phone menu.
        To add a menu item: select an existing one → <b>Duplicate</b> → change its text and link.
      </div>

      {!lay ? <p className="cmsx-muted">Loading…</p> : (
        <>
          <div className="card">
            <h2>Header HTML</h2>
            <p className="sub">Advanced: logo, desktop menu, mega menu, theme picker and mobile menu.</p>
            <textarea className="cmsx-textarea" value={lay.header} onChange={(e) => setLay({ ...lay, header: e.target.value })} spellCheck={false} />
          </div>
          <div className="card">
            <h2>Footer HTML</h2>
            <p className="sub">Advanced: footer links, email, social icons and the floating WhatsApp button.</p>
            <textarea className="cmsx-textarea" value={lay.footer} onChange={(e) => setLay({ ...lay, footer: e.target.value })} spellCheck={false} />
            <div className="save-row"><button className="cmsx-btn primary" disabled={busy} onClick={save}>{busy ? "Saving…" : "Save header & footer"}</button></div>
          </div>
          <div className="card">
            <h2>Version history</h2>
            <p className="sub">The last 25 saved versions. Restore one if something went wrong.</p>
            {!hist?.length ? <p className="cmsx-muted">No older versions yet.</p> : (
              <div className="hist">{hist.map((h, i) => (
                <div className="hist-item" key={i}><b>{fmtDate(h.savedAt)}</b><button className="cmsx-btn sm" onClick={() => restore(h)}>Restore</button></div>
              ))}</div>
            )}
          </div>
        </>
      )}
      {toastNode}
    </>
  );
}
