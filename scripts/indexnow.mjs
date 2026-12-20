import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const origin = "https://www.aabidev.site";
const keyLocation = origin + "/bingindexnowkey.txt";

function checkUrl(value) {
  const url = new URL(value);
  if (url.origin !== origin || url.href !== value || url.username || url.password || url.search || url.hash) {
    throw new Error("Expected a canonical www.aabidev.site URL");
  }
  return value;
}

async function get(url) {
  const response = await fetch(checkUrl(url), { redirect: "error", signal: AbortSignal.timeout(15000) });
  if (response.status !== 200) throw new Error(`${url} returned ${response.status}`);
  return response.text();
}

// Compare server-rendered copy and SEO fields, ignoring Next.js bundles and generated IDs.
export function fingerprint(html, url) {
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!canonical || new URL(canonical).href !== url || /<meta name="robots" content="[^"]*noindex/i.test(html)) {
    throw new Error(`Check canonical and robots tags on ${url}`);
  }
  const document = html.replace(/<script(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>|<style[^>]*>[\s\S]*?<\/style>/gi, "");
  const text = document.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const fields = document.match(/<meta (?:name="description"|property="og:[^"]+")[^>]*>/gi) ?? [];
  for (const [tag] of document.matchAll(/<(?:a|img)\s[^>]*>/gi)) {
    fields.push(...(tag.match(/\s(?:href|alt|src)="[^"]*"/gi) ?? []));
  }
  return createHash("sha256").update(JSON.stringify([text, fields])).digest("hex");
}

export function changes(previous, current) {
  if (!previous) return [];
  return [...new Set([...Object.keys(current), ...Object.keys(previous)])]
    .filter(url => current[url] !== previous[url]).map(checkUrl);
}

export async function submit(key, urls) {
  if (!urls.length) return;
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    redirect: "error",
    signal: AbortSignal.timeout(30000),
    body: JSON.stringify({ host: new URL(origin).host, key, keyLocation, urlList: urls.map(checkUrl) }),
  });
  if (![200, 202].includes(response.status)) throw new Error(`IndexNow HTTP ${response.status}`);
  console.log(response.status === 202 ? "HTTP 202 — key verification pending" : "HTTP 200 — submission accepted");
}

async function main() {
  const [mode, ...paths] = process.argv.slice(2);
  if (!["--check", "--submit", "--sync"].includes(mode) || (mode === "--submit") !== Boolean(paths.length)) {
    throw new Error("Usage: node scripts/indexnow.mjs --check | --submit /path ... | --sync");
  }
  const key = (await readFile(new URL("../public/bingindexnowkey.txt", import.meta.url), "utf8")).trim();
  if (!/^[a-zA-Z0-9-]{8,128}$/.test(key) || (await get(keyLocation)).trim() !== key) {
    throw new Error("Invalid or mismatched live IndexNow key");
  }
  const sitemap = await get(origin + "/sitemap.xml");
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => checkUrl(match[1]));
  if (!urls.includes(origin + "/") || !sitemap.trim().endsWith("</urlset>")) {
    throw new Error("Incomplete production sitemap");
  }
  console.log(`Live key verified, ${urls.length} sitemap URLs`);
  if (mode === "--submit") {
    const targets = [...new Set(paths.map(path => origin + path))];
    for (const url of targets) {
      if (!urls.includes(url)) throw new Error(`Not in production sitemap: ${url}`);
      fingerprint(await get(url), url);
    }
    console.log("Submitting", targets);
    await submit(key, targets);
    return;
  }

  const current = {};
  for (const url of urls) current[url] = fingerprint(await get(url), url);
  const file = "indexnow-state.json";
  const previous = await readFile(file, "utf8").then(JSON.parse).catch(error => {
    if (error.code !== "ENOENT") throw error;
  });
  const targets = changes(previous, current);
  console.log(previous ? "Added, updated or removed URLs" : "Initial baseline, no bulk submission", targets);
  if (mode === "--sync") {
    await submit(key, targets);
    await writeFile(file, JSON.stringify(current, null, 2) + "\n");
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
