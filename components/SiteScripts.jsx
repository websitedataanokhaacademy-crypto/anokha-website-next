"use client";

import { useEffect } from "react";
import initSite from "@/lib/site";

// Runs the original site interactions (theme picker, menu, reveal, counters, hero demo, forms...)
// once the page has hydrated. Guarded so React StrictMode's double effect in dev doesn't bind twice.
// Skipped inside the visual editor: there the page must stay exactly as stored (no runtime changes).
export default function SiteScripts() {
  useEffect(() => {
    if (window.__anokhaSiteInit || document.getElementById("cms-editor")) return;
    window.__anokhaSiteInit = true;
    initSite();
  }, []);
  return null;
}
