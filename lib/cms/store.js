// Storage for the CMS. Two drivers, same API:
//
//  • file  (default)  — JSON files in /content (site content, git-friendly) and /content/_private (leads, history,
//                        password; git-ignored). Works with `next dev`, `next start` and any normal Node server/VPS.
//  • redis (optional) — Upstash Redis over REST. Used automatically when UPSTASH_REDIS_REST_URL + _TOKEN
//                        (or Vercel's KV_REST_API_URL + KV_REST_API_TOKEN) are set. Use this on Vercel/Netlify,
//                        where the file system is read-only. Keys missing in Redis fall back to the /content files,
//                        so the site works straight away with the content that ships in the repo.
//
// Keys look like paths: "settings", "pages/about", "_private/leads". Blobs (uploaded images) are separate.
//
// File driver — where edits are saved:
//   • CMS_DATA_DIR env var, if set (absolute path), or
//   • on Hostinger's Node.js hosting (the app runs from .../hbuilds/...), automatically "<domain folder>/cms-data",
//     because Hostinger replaces the whole build folder on every deploy, or
//   • otherwise /content inside the project (local dev, VPS).
// When the data folder is separate, anything not saved there yet is read from the /content files that ship with
// the code, so the first deploy works with the current site content.
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.join(process.cwd(), "content");
const autoDataDir = () => {
  const cwd = process.cwd();
  const i = cwd.indexOf(path.sep + "hbuilds" + path.sep);
  return i > 0 ? path.join(cwd.slice(0, i), "cms-data") : ROOT;
};
export const DATA = process.env.CMS_DATA_DIR ? path.resolve(process.env.CMS_DATA_DIR) : autoDataDir();
const SEPARATE = DATA !== ROOT;
const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
const PREFIX = process.env.CMS_REDIS_PREFIX || "anokha:";

export const driver = REDIS_URL && REDIS_TOKEN ? "redis" : "file";

const safeKey = (key) => {
  if (!/^[a-zA-Z0-9_\-/.]+$/.test(key) || key.includes("..")) throw new Error("Bad storage key: " + key);
  return key;
};
const fileFor = (key, base = DATA) => path.join(base, safeKey(key) + ".json");
const blobFile = (name, base = DATA) => path.join(base, "media", safeKey(name));

async function readJson(file) {
  try { return JSON.parse(await fs.readFile(file, "utf8")); } catch { return null; }
}
// content that ships with the code (never private data)
async function readSeed(key) {
  return key.startsWith("_private/") ? null : readJson(fileFor(key, ROOT));
}
async function readSeedBlob(name) {
  try { return await fs.readFile(blobFile(name, ROOT)); } catch { return null; }
}
// file driver: saved data first, then the shipped content
async function readFileKey(key) {
  const v = await readJson(fileFor(key));
  return v != null || !SEPARATE ? v : readSeed(key);
}
async function writeAtomic(file, data) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  const tmp = file + "." + process.pid + "." + Date.now() + ".tmp";
  await fs.writeFile(tmp, data);
  await fs.rename(tmp, file);
}
const readOnlyHint = (e) => {
  if (e && (e.code === "EROFS" || e.code === "EACCES" || e.code === "EPERM")) {
    return new Error(
      `This server can't write to ${DATA}. Set CMS_DATA_DIR to a writable folder, or (on read-only hosting like ` +
      "Vercel) connect an Upstash Redis database: set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN."
    );
  }
  return e;
};

/* ---------------- redis (Upstash REST) ---------------- */
async function redis(cmd) {
  const res = await fetch(REDIS_URL, {
    method: "POST",
    headers: { Authorization: "Bearer " + REDIS_TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
    cache: "no-store",
  });
  const out = await res.json().catch(() => ({}));
  if (!res.ok || out.error) throw new Error("Redis error: " + (out.error || res.status));
  return out.result;
}

/* ---------------- public API ---------------- */
export async function get(key) {
  safeKey(key);
  if (driver === "redis") {
    const v = await redis(["GET", PREFIX + key]);
    if (v != null) return JSON.parse(v);
    return readSeed(key);
  }
  return readFileKey(key);
}

export async function getMany(keys) {
  if (!keys.length) return [];
  keys.forEach(safeKey);
  if (driver === "redis") {
    const vals = await redis(["MGET", ...keys.map((k) => PREFIX + k)]);
    return Promise.all(vals.map((v, i) => (v != null ? JSON.parse(v) : readSeed(keys[i]))));
  }
  return Promise.all(keys.map(readFileKey));
}

export async function set(key, value) {
  safeKey(key);
  if (driver === "redis") return void (await redis(["SET", PREFIX + key, JSON.stringify(value)]));
  try { await writeAtomic(fileFor(key), JSON.stringify(value, null, 1)); } catch (e) { throw readOnlyHint(e); }
}

export async function del(key) {
  safeKey(key);
  if (driver === "redis") {
    // Store a tombstone-free delete: the index (pages list / media list) decides what exists,
    // so a seed file left behind in /content is simply ignored.
    return void (await redis(["DEL", PREFIX + key]));
  }
  try { await fs.unlink(fileFor(key)); } catch (e) { if (e.code !== "ENOENT") throw readOnlyHint(e); }
}

export async function getBlob(name) {
  safeKey(name);
  if (driver === "redis") {
    const v = await redis(["GET", PREFIX + "blob/" + name]);
    if (v != null) return Buffer.from(v, "base64");
    return readSeedBlob(name);
  }
  try { return await fs.readFile(blobFile(name)); } catch {}
  return SEPARATE ? readSeedBlob(name) : null;
}

export async function setBlob(name, buf) {
  safeKey(name);
  if (driver === "redis") return void (await redis(["SET", PREFIX + "blob/" + name, buf.toString("base64")]));
  try { await writeAtomic(blobFile(name), buf); } catch (e) { throw readOnlyHint(e); }
}

export async function delBlob(name) {
  safeKey(name);
  if (driver === "redis") return void (await redis(["DEL", PREFIX + "blob/" + name]));
  try { await fs.unlink(blobFile(name)); } catch (e) { if (e.code !== "ENOENT") throw readOnlyHint(e); }
}
