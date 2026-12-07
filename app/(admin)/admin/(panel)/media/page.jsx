"use client";
import { useEffect, useRef, useState } from "react";
import { api, uploadFiles } from "@/components/cms/upload";
import { Head, useToast, ago } from "@/components/cms/admin/ui";

const kb = (n) => (n > 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1024)) + " KB");

export default function Media() {
  const [items, setItems] = useState(null);
  const [busy, setBusy] = useState(false);
  const input = useRef(null);
  const [toast, toastNode] = useToast();

  const load = () => api("media").then((r) => setItems(r.media)).catch((e) => toast(e.message, true));
  useEffect(() => { load(); }, []);

  const upload = async (files) => {
    if (!files?.length) return;
    setBusy(true);
    try { const r = await uploadFiles(files); toast(`Uploaded ${r.length} file${r.length > 1 ? "s" : ""} ✓`); load(); }
    catch (e) { toast(e.message, true); }
    setBusy(false);
  };
  const copy = (url) => { navigator.clipboard?.writeText(url); toast("Copied: " + url); };
  const remove = async (m) => {
    if (!confirm(`Delete ${m.file}? Pages that use it will show a broken image.`)) return;
    try { await api("media?file=" + encodeURIComponent(m.file), { method: "DELETE" }); load(); } catch (e) { toast(e.message, true); }
  };

  return (
    <>
      <Head title="Media library" sub="Upload images, then use them anywhere on the site (in the visual editor: click an image → Change image).">
        <button className="cmsx-btn primary" disabled={busy} onClick={() => input.current.click()}>{busy ? "Uploading…" : "⬆ Upload files"}</button>
        <input ref={input} type="file" multiple hidden accept="image/*,application/pdf,video/mp4,video/webm" onChange={(e) => upload(e.target.files)} />
      </Head>
      <div className="cmsx-drop" style={{ marginBottom: 16, background: "#fff" }} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); upload(e.dataTransfer.files); }}>
        Drag & drop images here · JPG, PNG, WebP, SVG, GIF, PDF, MP4 · up to 4 MB each (big photos are shrunk automatically)
      </div>
      {!items ? <p className="cmsx-muted">Loading…</p> : !items.length ? <div className="card empty">No uploads yet.</div> : (
        <div className="media-grid">
          {items.map((m) => (
            <div className="media-item" key={m.file}>
              <div className="prev">{m.type?.startsWith("image/") ? <img src={m.url} alt="" loading="lazy" /> : <span style={{ fontSize: 28 }}>📄</span>}</div>
              <div className="meta"><b title={m.file}>{m.file}</b><small>{kb(m.size)} · {ago(m.createdAt)}</small></div>
              <div className="row">
                <button className="cmsx-btn sm" onClick={() => copy(m.url)}>Copy link</button>
                <a className="cmsx-btn sm" href={m.url} target="_blank" rel="noopener">Open</a>
                <button className="cmsx-btn sm danger" onClick={() => remove(m)}>🗑</button>
              </div>
            </div>
          ))}
        </div>
      )}
      {toastNode}
    </>
  );
}
