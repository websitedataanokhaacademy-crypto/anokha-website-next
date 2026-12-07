import { Suspense } from "react";
import PagesManager from "@/components/cms/admin/PagesManager";

export default function Page() {
  return <Suspense fallback={<p className="cmsx-muted">Loading…</p>}><PagesManager /></Suspense>;
}
