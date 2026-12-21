import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { allImageSources, availabilityChecked, classifyIntent, contact, imagePreloadsForPath, pageMeta, priceList, pricing, pricingSummary, quickAnswers, routes, servicePages, siteUrl, structuredDataForPath, validateForm } from "../src/site.js";

test("route manifest and shared business facts stay complete", () => {
  assert.equal(routes.length, 15);
  assert.deepEqual(routes.map(([path]) => path), [
    "/", "/office-suites", "/dedicated-desks", "/meeting-rooms",
    "/virtual-office-auckland", "/experiences", "/community", "/contact",
    "/book-a-tour", "/pricing", "/faq", "/privacy-policy", "/workplace-policy", "/terms-of-service", "/location",
  ]);
  assert.equal(contact.email, "admin@cloudstudios.co.nz");
  assert.equal(contact.phoneHref, "tel:+6492188670");
  assert.match(contact.address, /109 Great South Road/);
  assert.equal(contact.brand, "Cloud Studios");
  assert.equal(siteUrl, "https://cloudstudios.co.nz");
  assert.equal(Object.keys(pageMeta).length, routes.length);
  assert.ok(routes.every(([path]) => pageMeta[path]?.title && pageMeta[path]?.description));
});

test("homepage exposes one preferred Google site name", () => {
  const homeGraph = structuredDataForPath("/")["@graph"];
  const website = homeGraph.filter((item) => item["@type"] === "WebSite");
  assert.equal(website.length, 1);
  assert.equal(website[0].name, "Cloud Studios");
  assert.equal(website[0].alternateName, "Cloud Studios Epsom");
  assert.equal(website[0].url, "https://cloudstudios.co.nz/");
  assert.equal(structuredDataForPath("/meeting-rooms")["@graph"].some((item) => item["@type"] === "WebSite"), false);
});

test("WebP images stay within the eager-loading budget", () => {
  const directory = new URL("../public/assets/cloud-studios/", import.meta.url);
  const webpFiles = readdirSync(directory).filter((file) => file.endsWith(".webp"));
  const sizes = Object.fromEntries(webpFiles.map((file) => [file, statSync(new URL(file, directory)).size]));
  assert.ok(Object.entries(sizes).filter(([file]) => !file.startsWith("location-building-hd-v6")).every(([, size]) => size <= 320 * 1024));
  assert.ok(sizes["location-building-hd-v6.webp"] <= 220 * 1024);
  assert.ok(sizes["location-building-hd-v6-4k.webp"] <= 700 * 1024);
  assert.ok(Object.values(sizes).reduce((total, size) => total + size, 0) <= 4.25 * 1024 * 1024);
  assert.ok(allImageSources.every((source) => source.endsWith(".webp")));
  assert.deepEqual(imagePreloadsForPath("/experiences"), ["/assets/cloud-studios/logo.webp", "/assets/cloud-studios/experiences-hero-v4.webp"]);
  assert.deepEqual(imagePreloadsForPath("/location"), ["/assets/cloud-studios/logo.webp", "/assets/cloud-studios/location-building-hd-v6.webp"]);
});

test("published pricing is present", () => {
  assert.equal(pricing.desks[0][1], "From $300 + GST / month");
  assert.equal(pricing.meeting[2][1], "$360 / day (+GST)");
  assert.ok(pricing.offices.some(({ status }) => status === "Leased"));
  assert.match(availabilityChecked, /2026/);
});

test("service pages use intent-specific actions and decision facts", () => {
  assert.match(servicePages.offices.action.to, /book-a-tour/);
  assert.match(servicePages.desks.action.to, /book-a-tour/);
  assert.match(servicePages.meeting.action.to, /contact/);
  assert.match(servicePages.virtual.action.to, /contact/);
  assert.ok(Object.values(servicePages).every(({ facts, faqs }) => facts.length >= 4 && faqs.length >= 3));
});

test("form validation checks required fields and email", () => {
  assert.deepEqual(validateForm({}, ["name", "email"]), {
    name: "This field is required.", email: "This field is required.",
  });
  assert.equal(validateForm({ name: "Kexin", email: "wrong" }, ["name", "email"]).email, "Enter a valid email address.");
  assert.deepEqual(validateForm({ name: "Kexin", email: "hello@example.com" }, ["name", "email"]), {});
});

test("intent instrumentation classifies conversion links", () => {
  assert.equal(classifyIntent("tel:+6492188670"), "phone_click");
  assert.equal(classifyIntent("mailto:admin@cloudstudios.co.nz"), "email_click");
  assert.equal(classifyIntent(contact.maps), "map_click");
  assert.equal(classifyIntent("/book-a-tour", "tour_cta"), "tour_cta");
  assert.equal(classifyIntent("/faq"), "");
});

test("production form handlers require authenticated SMTP and preserve delivery outcomes", () => {
  const common = readFileSync(new URL("../public/includes/form-common.php", import.meta.url), "utf8");
  const enquiry = readFileSync(new URL("../public/send-enquiry.php", import.meta.url), "utf8");
  const tour = readFileSync(new URL("../public/send-tour.php", import.meta.url), "utf8");

  assert.match(common, /private\/cloud-studios-forms/);
  assert.match(common, /CS_SMTP_PASSWORD/);
  assert.doesNotMatch(common, /'smtp_password'\s*=>\s*'[^']+'/);
  assert.doesNotMatch(common, /cs_php_mail_send/);
  assert.doesNotMatch(common, /@mail\s*\(/);
  assert.match(common, /smtp_not_configured/);
  assert.match(common, /'transport'\s*=>\s*'smtp'/);
  assert.match(enquiry, /cs_log_submission\('enquiry'/);
  assert.match(enquiry, /enquiry-admin/);
  assert.match(enquiry, /enquiry-customer/);
  assert.match(enquiry, /confirmation_sent/);
  assert.match(tour, /cs_log_submission\('tour'/);
  assert.match(tour, /Content-Type: text\/calendar/);
  assert.match(tour, /ORGANIZER;CN=Cloud Studios/);
  assert.match(tour, /ATTENDEE;CN=/);
  assert.match(tour, /STATUS:TENTATIVE/);
  assert.match(tour, /tour-admin/);
  assert.match(tour, /tour-customer/);
  assert.match(tour, /confirmation_sent/);
});

test("structured data describes services, prices and visible FAQs", () => {
  const types = (path) => structuredDataForPath(path)["@graph"].map((item) => item["@type"]);
  assert.deepEqual(types("/meeting-rooms"), ["LocalBusiness", "WebPage", "BreadcrumbList", "Service", "FAQPage", "MeetingRoom"]);
  assert.deepEqual(structuredDataForPath("/meeting-rooms/"), structuredDataForPath("/meeting-rooms"));
  const service = structuredDataForPath("/meeting-rooms")["@graph"].find((item) => item["@type"] === "Service");
  assert.equal(service.offers.price, 60);
  assert.equal(service.offers.priceCurrency, "NZD");
  assert.equal(service.offers.priceSpecification.valueAddedTaxIncluded, false);
  assert.equal(structuredDataForPath("/virtual-office-auckland")["@graph"].find((item) => item["@type"] === "Service").offers.price, 108);
  const faq = structuredDataForPath("/office-suites")["@graph"].find((item) => item["@type"] === "FAQPage");
  assert.deepEqual(faq.mainEntity.map((item) => item.name), servicePages.offices.faqs.map(([question]) => question));
  const business = JSON.stringify(structuredDataForPath("/")["@graph"].find((item) => item["@type"] === "LocalBusiness"));
  assert.doesNotMatch(business, /openingHours|aggregateRating|review/i);
});

test("build prerenders crawlable pages and crawler files", { skip: !existsSync(new URL("../dist/client/sitemap.xml", import.meta.url)) }, () => {
  const read = (file) => readFileSync(new URL(`../dist/client/${file}`, import.meta.url), "utf8");
  for (const [route] of routes) {
    const html = read(route === "/" ? "index.html" : `${route.slice(1)}/index.html`);
    assert.match(html, /<div id="root">.*<a class="skip-link"/);
    assert.match(html, /<h1[\s>]/);
    assert.ok(html.includes(`<link rel="canonical" href="https://cloudstudios.co.nz${route}" />`));
    assert.ok(read("sitemap.xml").includes(`<loc>https://cloudstudios.co.nz${route}</loc>`));
    const imgTags = html.match(/<img\b[^>]*>/g) || [];
    assert.ok(imgTags.length > 0 && imgTags.every((tag) => /\bwidth="\d+"/.test(tag) && /\bheight="\d+"/.test(tag)), `all images sized on ${route}`);
  }
  assert.match(read("meeting-rooms/index.html"), /<table class="price-table"/);
  assert.match(read("meeting-rooms/index.html"), /\$60 \/ hour/);
  assert.match(read("faq/index.html"), /How much is a dedicated desk\?/);
  assert.match(read("404.html"), /noindex,follow/);
  assert.doesNotMatch(read("404.html"), /rel="canonical"/);
  assert.match(read("robots.txt"), /Sitemap: https:\/\/cloudstudios\.co\.nz\/sitemap\.xml/);
  assert.match(read("llms.txt"), /^# Cloud Studios/);
  assert.doesNotMatch(read("llms.txt"), /Lunar Palace/);
  // Google shows the site icon in results only when the homepage declares a crawlable, square icon.
  assert.match(read("index.html"), /<link rel="icon" href="\/favicon\.ico"/);
  for (const icon of ["favicon.ico", "favicon-192.png", "apple-touch-icon.png"]) assert.ok(existsSync(new URL(`../dist/client/${icon}`, import.meta.url)));
});

test("pricing page repeats only the published prices", () => {
  const published = [...pricing.desks, ...pricing.meeting].map(([, price]) => price);
  assert.ok(published.every((price) => priceList.some((row) => row.price === price)));
  for (const figure of ["$1,200", "$300", "$430", "$60", "$200", "$360", "$108"]) assert.ok(pricingSummary.includes(figure), figure);
  assert.ok(priceList.some((row) => row.path === "/virtual-office-auckland" && row.price === "$108 + GST / month"));
  assert.ok(pageMeta["/pricing"].description.length >= 120 && pageMeta["/pricing"].description.length <= 160);
  const pricingGraph = structuredDataForPath("/pricing")["@graph"];
  const catalog = pricingGraph.find((item) => item["@type"] === "OfferCatalog");
  assert.deepEqual(catalog.itemListElement.map((offer) => offer.price), [1200, 300, 430, 60, 200, 360, 108]);
  assert.ok(catalog.itemListElement.every((offer) => offer.priceSpecification.valueAddedTaxIncluded === false));
  const pricingFaq = pricingGraph.find((item) => item["@type"] === "FAQPage");
  assert.equal(pricingFaq.mainEntity.length, 4);
});

test("opening hours appear in page copy but never in structured data", () => {
  for (const route of ["/", "/faq", "/pricing", "/meeting-rooms"]) {
    const json = JSON.stringify(structuredDataForPath(route));
    assert.doesNotMatch(json, /openingHours|2:00 am/i, route);
  }
});

test("quick answers state only published figures", () => {
  const text = quickAnswers.map(([, answer]) => answer).join(" ");
  const figures = text.match(/\$[\d,]+/g);
  const published = ["$1,200", "$300", "$430", "$60", "$200", "$360", "$108"];
  for (const figure of figures) assert.ok(published.includes(figure), figure);
  for (const figure of published) assert.ok(text.includes(figure), figure);
  assert.ok(!JSON.stringify(structuredDataForPath("/pricing")).includes("2:00 am"));
});
