// Tell IndexNow engines (Bing, Yandex, Naver, Seznam) which URLs changed. Discovery only; it does not force indexing.
// Usage, after a deploy is live:  node scripts/indexnow.mjs            (every URL in the live sitemap)
//                                 node scripts/indexnow.mjs /pricing /  (just these paths)
import { readdirSync } from "node:fs";

const host = "cloudstudios.co.nz";
const origin = `https://${host}`;
const keyFile = readdirSync(new URL("../public/", import.meta.url)).find((name) => /^[0-9a-f]{32}\.txt$/.test(name));
if (!keyFile) throw new Error("IndexNow key file missing from public/");
const key = keyFile.slice(0, -4);

const live = await fetch(`${origin}/${keyFile}`).then((r) => (r.ok ? r.text() : ""));
if (live.trim() !== key) throw new Error(`Key file not live yet at ${origin}/${keyFile}; deploy first.`);

const paths = process.argv.slice(2);
const urlList = paths.length
  ? paths.map((p) => new URL(p, origin).href.replace(/\/$/, p === "/" ? "/" : ""))
  : [...(await fetch(`${origin}/sitemap.xml`).then((r) => r.text())).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `${origin}/${keyFile}`, urlList }),
});
console.log(`IndexNow: ${response.status} ${response.statusText} for ${urlList.length} URLs`);
if (response.status >= 400) process.exitCode = 1;
