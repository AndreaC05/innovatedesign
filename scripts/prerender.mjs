// Inserta el HTML pre-renderizado de la landing dentro de dist/index.html.
// Se ejecuta con: npm run build  (vite build → vite build --ssr → este script)
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, resolve } from "node:path";

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const plantilla = resolve(raiz, "dist/index.html");
const servidor = resolve(raiz, "dist-ssr/entry-server.js");

const { render } = await import(pathToFileURL(servidor).href);
const html = readFileSync(plantilla, "utf-8");
if (!html.includes('<div id="root"></div>')) throw new Error('No encontré <div id="root"></div> en dist/index.html');
writeFileSync(plantilla, html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`));
rmSync(resolve(raiz, "dist-ssr"), { recursive: true, force: true });
console.log("Prerender listo: dist/index.html");
