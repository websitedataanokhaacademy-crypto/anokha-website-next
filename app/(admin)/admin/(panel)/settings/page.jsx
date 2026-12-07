"use client";
import { useEffect, useRef, useState } from "react";
import { api } from "@/components/cms/upload";
import { Head, useToast } from "@/components/cms/admin/ui";

const THEMES = [["purple", "Purple", "#7b2cbf"], ["green", "Green", "#15803d"], ["blue", "Blue", "#2563eb"], ["orange", "Orange", "#c2410c"], ["dark", "Dark", "#0f0d14"]];
const TABS = [["general", "General"], ["code", "Custom code"], ["redirects", "Redirects"], ["maintenance", "Maintenance"], ["security", "Password"], ["backup", "Backup"]];

export default function Settings() {
  const [s, setS] = useState(null);
  const [session, setSession] = useState(null);
  const [tab, setTab] = useState("general");
  const [busy, setBusy] = useState(false);
  const [toast, toastNode] = useToast();

  useEffect(() => {
    api("settings").then((r) => setS(r.settings)).catch((e) => toast(e.message, true));
    api("session").then(setSession).catch(() => {});
  }, []);

  const set = (k) => (e) => setS({ ...s, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const save = async (patch = s) => {
    setBusy(true);
    try { const r = await api("settings", { method: "PUT", body: patch }); setS(r.settings); toast("Saved ✓ — live on the website"); }
    catch (e) { toast(e.message, true); }
    setBusy(false);
  };
  const SaveBtn = () => <div className="save-row"><button className="cmsx-btn primary" disabled={busy} onClick={() => save()}>{busy ? "Saving…" : "Save settings"}</button></div>;

  if (!s) return <p className="cmsx-muted">Loading…</p>;

  return (
    <>
      <Head title="Settings" sub="Site-wide options. Changes apply to every page." />
      <div className="tabs">{TABS.map(([k, l]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>)}</div>

      {tab === "general" && (
        <div className="card">
          <h2>General</h2>
          <div className="form-grid">
            <div>
              <label className="cmsx-label">WhatsApp number (with country code)</label>
              <input className="cmsx-input" value={s.whatsapp} onChange={set("whatsapp")} placeholder="919876543210" inputMode="numeric" />
              <p className="hint">Used by every WhatsApp button and the floating chat icon. After a form is sent, the visitor's message also opens in WhatsApp to this number. Leave empty to turn this off.</p>
            </div>
            <div>
              <label className="cmsx-label">Site name</label>
              <input className="cmsx-input" value={s.siteName} onChange={set("siteName")} />
            </div>
            <div className="full">
              <label className="cmsx-label">Default colour theme (for new visitors)</label>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {THEMES.map(([v, l, c]) => (
                  <button key={v} className={"cmsx-btn" + (s.defaultTheme === v ? " primary" : "")} onClick={() => setS({ ...s, defaultTheme: v })}>
                    <span style={{ width: 14, height: 14, borderRadius: 99, background: c, display: "inline-block", border: "2px solid #fff", boxShadow: "0 0 0 1px #ccc" }} /> {l}
                  </button>
                ))}
              </div>
              <label className="check"><input type="checkbox" checked={s.showThemePicker} onChange={set("showThemePicker")} /> Let visitors change the colour theme (palette button in the header)</label>
            </div>
          </div>
          <SaveBtn />
        </div>
      )}

      {tab === "code" && (
        <>
          <div className="card">
            <h2>Custom CSS</h2>
            <p className="sub">Change any style on the site. Loaded after the main stylesheet, so your rules win. Example: <code>{".hero-title { font-size: 64px; }"}</code></p>
            <textarea className="cmsx-textarea code-area" value={s.customCss} onChange={set("customCss")} spellCheck={false} placeholder={":root {\n  /* your styles */\n}"} />
          </div>
          <div className="card">
            <h2>Code in &lt;head&gt;</h2>
            <p className="sub">Google Analytics, Google Tag Manager, Meta Pixel, Search Console verification… Paste the code exactly as the service gives it (&lt;script&gt;, &lt;meta&gt;, &lt;link&gt;, &lt;style&gt;).</p>
            <textarea className="cmsx-textarea code-area" value={s.headHtml} onChange={set("headHtml")} spellCheck={false} placeholder={'<meta name="google-site-verification" content="..." />\n<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXX"></script>'} />
          </div>
          <div className="card">
            <h2>Code at the end of &lt;body&gt;</h2>
            <p className="sub">Chat widgets, extra tracking scripts, &lt;noscript&gt; pixels.</p>
            <textarea className="cmsx-textarea code-area" value={s.bodyHtml} onChange={set("bodyHtml")} spellCheck={false} />
            <SaveBtn />
          </div>
        </>
      )}

      {tab === "redirects" && (
        <div className="card">
          <h2>Redirects</h2>
          <p className="sub">Send visitors from an old URL to a new one. Pages you rename get a redirect automatically.</p>
          {(s.redirects || []).map((r, i) => (
            <div className="redir" key={i}>
              <input className="cmsx-input" value={r.from} placeholder="/old-page" onChange={(e) => setS({ ...s, redirects: s.redirects.map((x, j) => (j === i ? { ...x, from: e.target.value } : x)) })} />
              <input className="cmsx-input" value={r.to} placeholder="/new-page or https://…" onChange={(e) => setS({ ...s, redirects: s.redirects.map((x, j) => (j === i ? { ...x, to: e.target.value } : x)) })} />
              <label className="check" style={{ marginTop: 0 }}><input type="checkbox" checked={!!r.permanent} onChange={(e) => setS({ ...s, redirects: s.redirects.map((x, j) => (j === i ? { ...x, permanent: e.target.checked } : x)) })} /> Permanent</label>
              <button className="cmsx-btn sm danger" onClick={() => setS({ ...s, redirects: s.redirects.filter((_, j) => j !== i) })}>Remove</button>
            </div>
          ))}
          <button className="cmsx-btn" onClick={() => setS({ ...s, redirects: [...(s.redirects || []), { from: "", to: "", permanent: true }] })}>＋ Add redirect</button>
          <SaveBtn />
        </div>
      )}

      {tab === "maintenance" && (
        <div className="card">
          <h2>Maintenance mode</h2>
          <p className="sub">Show a "we'll be back soon" message to visitors. You (logged in) still see the normal site.</p>
          <label className="check"><input type="checkbox" checked={s.maintenance.enabled} onChange={(e) => setS({ ...s, maintenance: { ...s.maintenance, enabled: e.target.checked } })} /> <b>Turn on maintenance mode</b></label>
          <label className="cmsx-label">Heading</label>
          <input className="cmsx-input" value={s.maintenance.title} onChange={(e) => setS({ ...s, maintenance: { ...s.maintenance, title: e.target.value } })} />
          <label className="cmsx-label">Message</label>
          <textarea className="cmsx-input" rows={3} value={s.maintenance.message} onChange={(e) => setS({ ...s, maintenance: { ...s.maintenance, message: e.target.value } })} />
          {s.maintenance.enabled && <div className="notice" style={{ marginTop: 14, marginBottom: 0 }}>When you save, visitors will NOT see your website until you turn this off.</div>}
          <SaveBtn />
        </div>
      )}

      {tab === "security" && <PasswordCard session={session} toast={toast} />}
      {tab === "backup" && <BackupCard session={session} toast={toast} />}
      {toastNode}
    </>
  );
}

function PasswordCard({ session, toast }) {
  const [f, setF] = useState({ current: "", next: "", again: "" });
  const [busy, setBusy] = useState(false);
  const submit = async () => {
    if (f.next !== f.again) return toast("New passwords don't match", true);
    setBusy(true);
    try { await api("password", { method: "POST", body: { current: f.current, next: f.next } }); toast("Password changed ✓"); setF({ current: "", next: "", again: "" }); }
    catch (e) { toast(e.message, true); }
    setBusy(false);
  };
  return (
    <div className="card" style={{ maxWidth: 520 }}>
      <h2>Change admin password</h2>
      <p className="sub">At least 8 characters. Other logged-in devices will be logged out.</p>
      {session?.passwordSource === "env" && <div className="notice info">You currently log in with the ADMIN_PASSWORD from the server settings. A password set here will replace it.</div>}
      <label className="cmsx-label">Current password</label>
      <input className="cmsx-input" type="password" autoComplete="current-password" value={f.current} onChange={(e) => setF({ ...f, current: e.target.value })} />
      <label className="cmsx-label">New password</label>
      <input className="cmsx-input" type="password" autoComplete="new-password" value={f.next} onChange={(e) => setF({ ...f, next: e.target.value })} />
      <label className="cmsx-label">New password again</label>
      <input className="cmsx-input" type="password" autoComplete="new-password" value={f.again} onChange={(e) => setF({ ...f, again: e.target.value })} />
      <div className="save-row"><button className="cmsx-btn primary" disabled={busy || !f.current || !f.next} onClick={submit}>Change password</button></div>
    </div>
  );
}

function BackupCard({ session, toast }) {
  const input = useRef(null);
  const [busy, setBusy] = useState(false);
  const restore = async (file) => {
    if (!file) return;
    if (!confirm("Restore this backup? Pages in the backup will replace the current ones (older versions stay in history).")) return;
    setBusy(true);
    try { const data = JSON.parse(await file.text()); const r = await api("import", { method: "POST", body: data }); toast(`Restored ${r.imported} pages ✓`); }
    catch (e) { toast(e.message, true); }
    setBusy(false);
  };
  return (
    <>
      <div className="card">
        <h2>Backup</h2>
        <p className="sub">Download all pages, header, footer and settings as one file. Keep it safe — you can restore it any time.</p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <a className="cmsx-btn primary" href="/api/admin/export">⬇ Download backup</a>
          <button className="cmsx-btn" disabled={busy} onClick={() => input.current.click()}>{busy ? "Restoring…" : "⬆ Restore from backup"}</button>
          <input ref={input} type="file" accept="application/json,.json" hidden onChange={(e) => restore(e.target.files[0])} />
        </div>
        <p className="hint">Uploaded images are not inside the backup file; they stay in the Media library.</p>
      </div>
      <div className="card">
        <h2>Storage</h2>
        <p className="sub" style={{ marginBottom: 0 }}>
          {session?.driver === "redis"
            ? "Content is saved in your Upstash Redis database."
            : <>Content is saved as files on this server, in: <code style={{ wordBreak: "break-all" }}>{session?.dataDir || "content/"}</code></>}
        </p>
      </div>
    </>
  );
}
