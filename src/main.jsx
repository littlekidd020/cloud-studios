import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App.jsx";
import { normalizePath } from "./site.js";
import "@fontsource/cormorant-garamond/latin-400.css";
import "@fontsource/cormorant-garamond/latin-400-italic.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/manrope/latin-400.css";
import "@fontsource/manrope/latin-500.css";
import "@fontsource/manrope/latin-600.css";
import "@fontsource/manrope/latin-700.css";
import "./styles.css";

const container = document.getElementById("root");
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Production pages are prerendered at build time; hydrate when the prerendered document matches the current route,
// or render fresh when an SPA fallback (preview/worker/404) served another route's HTML shell.
const canonicalHref = document.querySelector('link[rel="canonical"]')?.getAttribute("href");
let prerenderedPath = null;
if (canonicalHref) {
  try {
    prerenderedPath = normalizePath(new URL(canonicalHref, window.location.origin).pathname);
  } catch {}
}
if (container.hasChildNodes() && prerenderedPath === normalizePath(window.location.pathname)) {
  hydrateRoot(container, app);
} else {
  container.replaceChildren();
  createRoot(container).render(app);
}
