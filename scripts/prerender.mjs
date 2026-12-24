// Escribe el contenido de la página dentro de docs/index.html después del build,
// para que los buscadores lean el texto sin tener que ejecutar JavaScript.
import fs from "node:fs";
import { createElement, StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const file = new URL("../docs/index.html", import.meta.url);
const marker = '<div id="root"></div>';

const vite = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: "custom",
  logLevel: "error",
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.jsx");
  const html = renderToString(createElement(StrictMode, null, createElement(App)));
  const page = fs.readFileSync(file, "utf8");
  if (!page.includes(marker)) throw new Error("No se encontró el contenedor #root en docs/index.html");
  fs.writeFileSync(file, page.replace(marker, () => `<div id="root">${html}</div>`));
  console.log(`Contenido escrito en docs/index.html (${html.length} caracteres)`);
} finally {
  await vite.close();
}
