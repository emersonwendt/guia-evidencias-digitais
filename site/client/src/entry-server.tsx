import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "./App";

export { PAGINAS, seoDaRota, SITE, NOME } from "./seo";

/** Pré-renderização: devolve o HTML de uma rota (usado por scripts/prerender.mjs). */
export function render(caminho: string): string {
  return renderToString(
    <Router ssrPath={caminho}>
      <App />
    </Router>
  );
}
