import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const raiz = document.getElementById("root")!;
// As páginas principais chegam pré-renderizadas (scripts/prerender.mjs): hidrata se o HTML
// é da mesma rota; nas demais (ex.: /imprimir, que recebe o HTML da inicial), monta do zero.
if (raiz.hasChildNodes() && raiz.dataset.rota === window.location.pathname) {
  hydrateRoot(raiz, <App />);
} else {
  raiz.innerHTML = "";
  createRoot(raiz).render(<App />);
}
