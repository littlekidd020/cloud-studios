#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  availabilityChecked, contact, faqs, imagePreloadsForPath, pageMeta, pricing, quickAnswers, routes, servicePages, services,
  siteUrl, socialImageForPath, structuredDataForPath,
} from "../src/site.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const client = path.join(root, "dist", "client");
const ssr = path.join(root, "dist", "ssr");
const index = path.join(client, "index.html");
const serverEntry = path.join(ssr, "entry-server.js");

if (!existsSync(index)) throw new Error("Missing static build entry: " + index);
if (!existsSync(serverEntry)) throw new Error("Missing prerender entry: " + serverEntry);

process.env.NODE_ENV ||= "production";
const source = readFileSync(index, "utf8");
const { render } = await import(pathToFileURL(serverEntry).href);

function escapeHtml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

// Replacement callbacks keep "$" in prices and markup literal.
function swap(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error("Static template is missing " + pattern);
  return html.replace(pattern, () => replacement);
}

function replaceMeta(html, attribute, key, content) {
  return swap(html, new RegExp(`<meta ${attribute}="${key}" content="[^"]*"\\s*/?>`), `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`);
}

function renderDocument(pathname, meta, { indexable = true } = {}) {
  const canonical = `${siteUrl}${pathname}`;
  // React emits its own image preloads ahead of the app markup; the document head already carries the route preloads.
  const markup = render(pathname).replace(/^(?:<link rel="preload"[^>]*>)+/, "");
  if (!/<h1[\s>]/.test(markup)) throw new Error("Prerendered route has no H1: " + pathname);

  let html = swap(source, /<title>[^<]*<\/title>/, `<title>${escapeHtml(meta.title)}</title>`);
  html = swap(html, /<script id="local-business-data" type="application\/ld\+json">[\s\S]*?<\/script>/, `<script id="local-business-data" type="application/ld+json">${JSON.stringify(structuredDataForPath(pathname)).replaceAll("<", "\\u003c")}</script>`);
  html = swap(html, /<!-- route-image-preloads -->[\s\S]*?<!-- \/route-image-preloads -->/, `<!-- route-image-preloads -->\n${imagePreloadsForPath(pathname).map((image) => `    <link rel="preload" as="image" href="${escapeHtml(image)}" fetchpriority="high" data-route-image />`).join("\n")}\n    <!-- /route-image-preloads -->`);
  html = swap(html, /<link rel="canonical" href="[^"]*"\s*\/>\n?/, indexable ? `<link rel="canonical" href="${canonical}" />\n` : "");
  html = swap(html, /<div id="root"><\/div>/, `<div id="root">${markup}</div>`);

  html = replaceMeta(html, "name", "description", meta.description);
  html = replaceMeta(html, "name", "application-name", contact.brand);
  html = replaceMeta(html, "name", "robots", indexable ? "index,follow,max-image-preview:large" : "noindex,follow");
  html = replaceMeta(html, "property", "og:site_name", contact.brand);
  html = replaceMeta(html, "property", "og:title", meta.title);
  html = replaceMeta(html, "property", "og:description", meta.description);
  html = replaceMeta(html, "property", "og:url", canonical);
  html = replaceMeta(html, "property", "og:image", socialImageForPath(pathname));
  html = replaceMeta(html, "name", "twitter:title", meta.title);
  html = replaceMeta(html, "name", "twitter:description", meta.description);
  html = replaceMeta(html, "name", "twitter:image", socialImageForPath(pathname));
  return html;
}

for (const [route] of routes) {
  const directory = route === "/" ? client : path.join(client, route.slice(1));
  mkdirSync(directory, { recursive: true });
  writeFileSync(path.join(directory, "index.html"), renderDocument(route, pageMeta[route]));
}

// Real 404 document for the web server: branded, linked back into the site and kept out of the index.
writeFileSync(path.join(client, "404.html"), renderDocument("/404", {
  title: `Page not found | ${contact.brand}`,
  description: "This page is not available. Return to Cloud Studios in Epsom, Auckland.",
}, { indexable: false }));

function lastModified() {
  try {
    return execFileSync("git", ["log", "-1", "--format=%cs"], { cwd: root, encoding: "utf8" }).trim();
  } catch {
    return "";
  }
}

const lastmod = lastModified();
writeFileSync(path.join(client, "sitemap.xml"), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map(([route]) => `  <url><loc>${siteUrl}${route}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`),
  "</urlset>",
  "",
].join("\n"));

writeFileSync(path.join(client, "robots.txt"), [
  "# Cloud Studios welcomes search engines and AI answer engines.",
  "User-agent: *",
  "Allow: /",
  "Disallow: /send-enquiry.php",
  "Disallow: /send-tour.php",
  "Disallow: /includes/",
  "",
  `Sitemap: ${siteUrl}/sitemap.xml`,
  "",
].join("\n"));

// llms.txt is generated from the same data the pages render, so facts cannot drift.
const priceLines = [
  ...pricing.desks.map(([name, price]) => `- ${name}: ${price}`),
  ...pricing.meeting.map(([name, price]) => `- Meeting and training room, ${name.toLowerCase()}: ${price}`),
];
writeFileSync(path.join(client, "llms.txt"), [
  `# ${contact.brand}`,
  "",
  `> ${contact.brand} is a managed serviced office and coworking space at ${contact.address}, close to Newmarket. It offers private office suites, dedicated desks, meeting and training room hire and virtual office services in a quiet, low-density, work-focused environment.`,
  "",
  `- Address: ${contact.address}`,
  `- Phone: ${contact.phone}`,
  `- Email: ${contact.email}`,
  `- Map: ${contact.maps}`,
  "",
  "## Quick answers",
  "",
  ...quickAnswers.map(([topic, answer]) => `- ${topic}: ${answer}`),
  "",
  "## Services (Epsom, Auckland, New Zealand)",
  "",
  ...services.map((service) => `- [${service.title}](${siteUrl}${service.path}): ${service.summary} ${service.price}.${service.availability ? ` ${service.availability}.` : ""}`),
  "",
  `## Prices — Epsom, Auckland, New Zealand (NZD, excluding GST; availability checked ${availabilityChecked})`,
  "",
  `- Private office suites: ${services[0].price}`,
  ...priceLines,
  `- Virtual office: ${services[3].price}`,
  "",
  "## Key facts",
  "",
  ...Object.values(servicePages).flatMap((page) => page.facts.map(([label, detail]) => `- ${page.title}, ${label.toLowerCase()}: ${detail}`)),
  "",
  "## Questions and answers",
  "",
  ...faqs.flatMap(([question, answer]) => [`### ${question}`, "", answer, ""]),
  "## Pages",
  "",
  ...routes.map(([route, label]) => `- [${label}](${siteUrl}${route}): ${pageMeta[route].description}`),
  "",
].join("\n"));

rmSync(ssr, { recursive: true, force: true });

console.log(`Prerendered ${routes.length} routes plus 404.html, sitemap.xml, robots.txt and llms.txt in dist/client`);
