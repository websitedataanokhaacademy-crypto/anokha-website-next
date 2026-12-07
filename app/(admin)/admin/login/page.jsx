"use client";
import { useEffect, useState } from "react";

export default function LoginPage() {
  const [info, setInfo] = useState(null);
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const next = () => {
    const n = new URLSearchParams(location.search).get("next");
    return n && n.startsWith("/") && !n.startsWith("//") ? n : "/admin";
  };

  useEffect(() => {
    fetch("/api/admin/session").then((r) => r.json()).then((d) => {
      if (d.admin) location.replace(next());
      else setInfo(d);
    }).catch(() => setInfo({}));
  }, []);

  const setup = info && !info.passwordSource;

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    if (setup && pw !== pw2) return setErr("Both passwords must match");
    setBusy(true);
    const res = await fetch("/api/admin/" + (setup ? "setup" : "login"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: pw }),
    });
    const d = await res.json().catch(() => ({}));
    setBusy(false);
    if (!d.ok) return setErr(d.error || "Login failed");
    location.replace(next());
  };

  return (
    <div className="login">
      <form className="card" onSubmit={submit}>
        <img src="/assets/logo-horizontal.png" alt="Anokha Academy" />
        <h1>{setup ? "Create your admin password" : "Admin login"}</h1>
        <p>{setup ? "First time here. Choose a password (at least 8 characters) to protect your admin panel." : "Log in to manage your website."}</p>
        {!info ? <p>Loading…</p> : (
          <>
            <label className="cmsx-label" htmlFor="pw">Password</label>
            <input id="pw" className="cmsx-input" type="password" autoFocus autoComplete={setup ? "new-password" : "current-password"} value={pw} onChange={(e) => setPw(e.target.value)} />
            {setup && (
              <>
                <label className="cmsx-label" htmlFor="pw2">Type it again</label>
                <input id="pw2" className="cmsx-input" type="password" autoComplete="new-password" value={pw2} onChange={(e) => setPw2(e.target.value)} />
              </>
            )}
            {err && <p className="cmsx-err" style={{ marginTop: 12, marginBottom: 0 }}>{err}</p>}
            <button className="cmsx-btn primary" disabled={busy || !pw}>{busy ? "Please wait…" : setup ? "Create password & enter" : "Log in"}</button>
            <p style={{ marginTop: 16, marginBottom: 0, fontSize: 12.5, textAlign: "center" }}><a href="/">← Back to website</a></p>
          </>
        )}
      </form>
    </div>
  );
}
