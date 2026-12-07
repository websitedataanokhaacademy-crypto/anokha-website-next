// Admin login. The password is either:
//   • set from the admin panel (stored as a scrypt hash in content/_private/auth.json), or
//   • the ADMIN_PASSWORD environment variable (used until a password is set from the panel).
// Sessions are an HMAC-signed cookie. Changing the password logs out every other session.
import crypto from "node:crypto";
import { cookies } from "next/headers";
import * as store from "./store";

const COOKIE = "anokha_admin";
const SESSION_DAYS = 14;

const sha = (s) => crypto.createHash("sha256").update(s).digest("hex");
const b64u = (s) => Buffer.from(s).toString("base64url");

async function getAuth() {
  return store.get("_private/auth");
}

// Returns "stored" | "env" | null (no password configured yet)
export async function passwordSource() {
  if ((await getAuth())?.hash) return "stored";
  if (process.env.ADMIN_PASSWORD) return "env";
  return null;
}

async function secret() {
  const a = await getAuth();
  const basis = a?.hash || (process.env.ADMIN_PASSWORD ? sha(process.env.ADMIN_PASSWORD) : "none");
  return sha((process.env.ADMIN_SECRET || "anokha-cms") + ":" + basis);
}

const scrypt = (pw, salt) => new Promise((res, rej) =>
  crypto.scrypt(pw, salt, 64, (e, k) => (e ? rej(e) : res(k.toString("hex")))));

const safeEq = (a, b) => {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

export async function checkPassword(pw) {
  if (!pw) return false;
  const a = await getAuth();
  if (a?.hash) return safeEq(await scrypt(pw, a.salt), a.hash);
  if (process.env.ADMIN_PASSWORD) return safeEq(sha(pw), sha(process.env.ADMIN_PASSWORD));
  return false;
}

export async function setPassword(pw) {
  if (!pw || pw.length < 8) throw new Error("Password must be at least 8 characters");
  const salt = crypto.randomBytes(16).toString("hex");
  await store.set("_private/auth", { salt, hash: await scrypt(pw, salt), updatedAt: new Date().toISOString() });
}

export async function makeSession() {
  const payload = b64u(JSON.stringify({ exp: Date.now() + SESSION_DAYS * 864e5 }));
  const sig = crypto.createHmac("sha256", await secret()).update(payload).digest("base64url");
  return { name: COOKIE, value: payload + "." + sig, maxAge: SESSION_DAYS * 86400 };
}

export async function verifySession(token) {
  if (!token || !token.includes(".")) return false;
  const [payload, sig] = token.split(".");
  const want = crypto.createHmac("sha256", await secret()).update(payload).digest("base64url");
  if (!safeEq(sig, want)) return false;
  try { return JSON.parse(Buffer.from(payload, "base64url").toString()).exp > Date.now(); } catch { return false; }
}

export async function isAdmin() {
  const jar = await cookies();
  return verifySession(jar.get(COOKIE)?.value);
}

export const COOKIE_NAME = COOKIE;
export const cookieOptions = (maxAge) => ({
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge,
});

/* tiny in-memory login throttle (per server instance) */
const attempts = new Map();
export function throttle(ip) {
  const now = Date.now();
  const a = attempts.get(ip) || { n: 0, t: now };
  if (now - a.t > 15 * 60e3) { a.n = 0; a.t = now; }
  a.n++;
  attempts.set(ip, a);
  return a.n > 10;
}
