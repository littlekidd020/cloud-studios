import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { Site } from "./App.jsx";

// Build-time prerender entry: returns the same markup the browser app renders for a route.
export function render(pathname) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={pathname}>
        <Site />
      </StaticRouter>
    </React.StrictMode>,
  );
}
