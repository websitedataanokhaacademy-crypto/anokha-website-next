// Serves images/files uploaded from Admin → Media (stored in content/media or Redis).
import { readMedia } from "@/lib/cms/content";

export async function GET(_req, { params }) {
  const { file } = await params;
  let m = null;
  try { m = await readMedia(decodeURIComponent(file)); } catch {}
  if (!m) return new Response("Not found", { status: 404 });
  return new Response(m.buf, {
    headers: {
      "Content-Type": m.type || "application/octet-stream",
      "Cache-Control": "public, max-age=86400",
      "X-Content-Type-Options": "nosniff",
      ...(m.type === "image/svg+xml" ? { "Content-Security-Policy": "script-src 'none'" } : {}),
    },
  });
}
