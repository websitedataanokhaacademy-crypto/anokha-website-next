"use client";
import { useCallback, useRef, useState } from "react";

export function useToast() {
  const [t, setT] = useState(null);
  const timer = useRef();
  const show = useCallback((msg, err) => {
    setT({ msg, err });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setT(null), err ? 5000 : 2400);
  }, []);
  const node = t ? <div className={"cmsx-toast" + (t.err ? " err" : "")}>{t.msg}</div> : null;
  return [show, node];
}

export function Head({ title, sub, children }) {
  return (
    <div className="ad-head">
      <div><h1>{title}</h1>{sub && <p>{sub}</p>}</div>
      {children && <div className="row">{children}</div>}
    </div>
  );
}

export const fmtDate = (s) => {
  if (!s) return "—";
  const d = new Date(s);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) + ", " +
    d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
};

export const ago = (s) => {
  if (!s) return "—";
  const m = Math.round((Date.now() - new Date(s)) / 60000);
  if (m < 1) return "just now";
  if (m < 60) return m + " min ago";
  const h = Math.round(m / 60);
  if (h < 24) return h + " hr ago";
  const d = Math.round(h / 24);
  return d < 30 ? d + " days ago" : new Date(s).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
};

export const TYPE_LABEL = { page: "Page", service: "Service", blog: "Blog post", system: "System" };
