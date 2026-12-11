// Serve a pasta out/ como o GitHub Pages faria. Uso: npm start (depois de npm run build).
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const raiz = join(import.meta.dirname, "..", "out");
const porta = Number(process.env.PORT ?? 4311);
const tipos = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".mp4": "video/mp4",
  ".woff2": "font/woff2",
};

async function arquivo(caminho) {
  const s = await stat(caminho).catch(() => null);
  if (s?.isFile()) return caminho;
  if (s?.isDirectory()) return arquivo(join(caminho, "index.html"));
  return null;
}

createServer(async (req, res) => {
  const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const alvo = normalize(join(raiz, url));
  if (!alvo.startsWith(raiz)) return res.writeHead(403).end();
  const s = await stat(alvo).catch(() => null);
  const busca = new URL(req.url, "http://x").search;
  if (s?.isDirectory() && !url.endsWith("/")) return res.writeHead(301, { Location: `${url}/${busca}` }).end();
  const achado = await arquivo(alvo);
  const final = achado ?? join(raiz, "404.html");
  res.writeHead(achado ? 200 : 404, { "Content-Type": tipos[extname(final)] ?? "application/octet-stream" });
  res.end(await readFile(final));
}).listen(porta, () => console.log(`Site em http://localhost:${porta}`));
