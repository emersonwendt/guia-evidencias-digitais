// Pré-renderiza as páginas principais depois do `vite build`:
// cada rota ganha um HTML próprio (dist/vitimas.html etc.) com o texto da página já dentro
// e com título, descrição, canonical, Open Graph e trilha (BreadcrumbList) da rota.
// Uso: node scripts/prerender.mjs   (a partir da pasta site/)
import { build } from "vite";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const raiz = path.resolve(import.meta.dirname, "..");
const dist = path.join(raiz, "dist");
const ssrDir = path.join(raiz, "dist-ssr");

await build({
  configFile: path.join(raiz, "vite.config.ts"),
  logLevel: "warn",
  build: {
    ssr: path.join(raiz, "client", "src", "entry-server.tsx"),
    outDir: ssrDir,
    emptyOutDir: true,
  },
});

const { render, PAGINAS, seoDaRota, SITE, NOME } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);

const modelo = fs.readFileSync(path.join(dist, "index.html"), "utf-8");
const esc = (t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function trocar(html, re, novo, rotulo) {
  if (!re.test(html)) throw new Error(`prerender: não achei ${rotulo} no index.html`);
  return html.replace(re, novo);
}

for (const caminho of Object.keys(PAGINAS)) {
  const s = seoDaRota(caminho);
  let html = modelo;
  html = trocar(html, /<title>[^<]*<\/title>/, `<title>${esc(s.titulo)}</title>`, "title");
  html = trocar(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(s.descricao)}" />`, "description");
  html = trocar(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${s.url}" />`, "canonical");
  html = trocar(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${s.url}" />`, "og:url");
  html = trocar(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(s.titulo)}" />`, "og:title");
  html = trocar(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(s.descricao)}" />`, "og:description");
  html = trocar(html, /<meta name="twitter:url" content="[^"]*" \/>/, `<meta name="twitter:url" content="${s.url}" />`, "twitter:url");
  html = trocar(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(s.titulo)}" />`, "twitter:title");
  html = trocar(html, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(s.descricao)}" />`, "twitter:description");

  if (s.trilha) {
    const trilha = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: NOME, item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: s.trilha, item: s.url },
      ],
    };
    html = html.replace("</head>", `    <script type="application/ld+json">${JSON.stringify(trilha)}</script>\n  </head>`);
  }

  const corpo = render(caminho);
  html = trocar(html, /<div id="root"><\/div>/, `<div id="root" data-rota="${caminho}">${corpo}</div>`, "#root");

  // /vitimas -> dist/vitimas.html (a Cloudflare Pages serve /vitimas sem barra no fim)
  const destino = caminho === "/" ? path.join(dist, "index.html") : path.join(dist, `${caminho.slice(1)}.html`);
  fs.writeFileSync(destino, html);
  console.log(`prerender: ${caminho} -> ${path.relative(raiz, destino)} (${Math.round(html.length / 1024)} KB)`);
}

fs.rmSync(ssrDir, { recursive: true, force: true });
