// Public endpoint: the contact + academy forms post here, and submissions show up in Admin → Leads.
import { addLead } from "@/lib/cms/content";

const hits = new Map();
const limited = (ip) => {
  const now = Date.now();
  const h = (hits.get(ip) || []).filter((t) => now - t < 10 * 60e3);
  h.push(now);
  hits.set(ip, h);
  return h.length > 8;
};

export async function POST(req) {
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "local";
  if (limited(ip)) return Response.json({ ok: false, error: "Too many requests" }, { status: 429 });

  let body;
  try { body = await req.json(); } catch { return Response.json({ ok: false }, { status: 400 }); }
  const raw = body && typeof body.fields === "object" ? body.fields : {};
  const fields = {};
  for (const [k, v] of Object.entries(raw).slice(0, 30)) {
    if (/^[\w-]{1,40}$/.test(k)) fields[k] = String(v ?? "").slice(0, 3000);
  }
  if (!fields.name && !fields.phone && !fields.email) return Response.json({ ok: false }, { status: 400 });

  try {
    await addLead({
      form: String(body.form || "form").slice(0, 40),
      page: String(body.page || "").slice(0, 200),
      fields,
      ua: (req.headers.get("user-agent") || "").slice(0, 200),
    });
  } catch (e) {
    console.error("lead save failed", e);
    return Response.json({ ok: false }, { status: 500 });
  }
  return Response.json({ ok: true });
}
