"use client";
// Media library modal: pick an existing image or upload new ones. Used by the visual editor and the admin panel.
import { useEffect, useRef, useState } from "react";
import { api, uploadFiles } from "./upload";

const SITE_ASSETS = [
  "/assets/logo-horizontal.png", "/assets/logo-mark.png", "/assets/logo-full.jpg", "/assets/favicon.png",
];

export function Modal({ title, onClose, children, wide, footer }) {
  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className="cmsx-modal-bg" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={"cmsx-modal" + (wide ? " wide" : "")} role="dialog" aria-label={title}>
        <div className="cmsx-modal-head">
          <b>{title}</b>
          <button className="cmsx-x" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className="cmsx-modal-body">{children}</div>
        {footer && <div className="cmsx-modal-foot">{footer}</div>}
      </div>
    </div>
  );
}

export default function MediaPicker({ onPick, onClose, accept = "image/*" }) {
  const [items, setItems] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [url, setUrl] = useState("");
  const input = useRef(null);

  const load = () => api("media").then((r) => setItems(r.media)).catch((e) => setErr(e.message));
  useEffect(() => { load(); }, []);

  const upload = async (files) => {
    if (!files?.length) return;
    setBusy(true); setErr("");
    try {
      const added = await uploadFiles(files);
      await load();
      if (added.length === 1) onPick(added[0].url);
    } catch (e) { setErr(e.message); }
    setBusy(false);
  };

  return (
    <Modal title="Choose an image" onClose={onClose} wide>
      <div
        className="cmsx-drop"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); upload(e.dataTransfer.files); }}
      >
        <button className="cmsx-btn primary" disabled={busy} onClick={() => input.current.click()}>
          {busy ? "Uploading…" : "⬆ Upload from computer"}
        </button>
        <span>or drag & drop images here · max 4 MB (big photos are shrunk automatically)</span>
        <input ref={input} type="file" accept={accept} multiple hidden onChange={(e) => upload(e.target.files)} />
      </div>
      {err && <p className="cmsx-err">{err}</p>}
      <div className="cmsx-url-row">
        <input className="cmsx-input" placeholder="…or paste an image URL (https://…)" value={url} onChange={(e) => setUrl(e.target.value)} />
        <button className="cmsx-btn" disabled={!url.trim()} onClick={() => onPick(url.trim())}>Use URL</button>
      </div>
      <p className="cmsx-label">Your uploads</p>
      {!items ? <p className="cmsx-muted">Loading…</p> : !items.length ? <p className="cmsx-muted">No uploads yet.</p> : (
        <div className="cmsx-grid">
          {items.filter((m) => m.type?.startsWith("image/")).map((m) => (
            <button key={m.file} className="cmsx-thumb" onClick={() => onPick(m.url)} title={m.file}>
              <img src={m.url} alt="" loading="lazy" />
              <small>{m.file}</small>
            </button>
          ))}
        </div>
      )}
      <p className="cmsx-label">Site logos</p>
      <div className="cmsx-grid">
        {SITE_ASSETS.map((u) => (
          <button key={u} className="cmsx-thumb" onClick={() => onPick(u)}><img src={u} alt="" /><small>{u.split("/").pop()}</small></button>
        ))}
      </div>
    </Modal>
  );
}
