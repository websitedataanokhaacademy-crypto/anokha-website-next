// Shared upload helper (editor + admin): shrinks big photos in the browser, then uploads to /api/admin/media.
const SHRINKABLE = /^image\/(jpeg|png|webp)$/;
const MAX_BYTES = 1.5 * 1024 * 1024;
const MAX_SIDE = 2400;

async function shrink(file) {
  if (!SHRINKABLE.test(file.type) || file.size <= MAX_BYTES) return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * scale);
    c.height = Math.round(bmp.height * scale);
    c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise((r) => c.toBlob(r, "image/webp", 0.85));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".webp", { type: "image/webp" });
  } catch {
    return file;
  }
}

export async function uploadFiles(fileList) {
  const fd = new FormData();
  for (const f of fileList) fd.append("file", await shrink(f));
  const res = await fetch("/api/admin/media", { method: "POST", body: fd });
  const out = await res.json().catch(() => ({}));
  if (!res.ok || !out.ok) throw new Error(out.error || "Upload failed");
  return out.items;
}

export async function api(path, { method = "GET", body } = {}) {
  const res = await fetch("/api/admin/" + path, {
    method,
    headers: body !== undefined ? { "Content-Type": "application/json" } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const out = await res.json().catch(() => ({ ok: false, error: "Server error" }));
  if (res.status === 401 && typeof window !== "undefined" && !path.startsWith("login")) {
    window.location.href = "/admin/login?next=" + encodeURIComponent(location.pathname + location.search);
  }
  if (!res.ok || !out.ok) throw new Error(out.error || "Request failed");
  return out;
}
