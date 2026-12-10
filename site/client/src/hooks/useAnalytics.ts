import { useEffect, useRef } from "react";
import { useLocation } from "wouter";

/**
 * Contagem de acessos pelo GoatCounter (sem cookies).
 * O script é carregado em client/index.html com data-goatcounter-settings='{"no_onload": true}',
 * e aqui contamos cada troca de rota da SPA.
 */
type GoatCounter = {
  count: (vars: { path: string; title?: string; event?: boolean }) => void;
};

function gc(): GoatCounter | undefined {
  return (window as unknown as { goatcounter?: GoatCounter }).goatcounter;
}

let impressaoPeloBotao = false;
/** O botão de PDF já conta o próprio evento; isto evita contar de novo no beforeprint. */
export function marcarImpressaoPeloBotao() {
  impressaoPeloBotao = true;
  setTimeout(() => (impressaoPeloBotao = false), 5000);
}

export function usePageTracking() {
  const [location] = useLocation();

  // Impressão/PDF pelo menu do navegador (Ctrl+P), fora do botão do site
  useEffect(() => {
    const aoImprimir = () => {
      if (impressaoPeloBotao) return;
      trackEvent(`pdf-ctrlp${window.location.pathname}`, "Impressão pelo navegador");
    };
    // Downloads (links com "download") e links para outros sites
    const aoClicar = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a || !a.href) return;
      const url = new URL(a.href, window.location.href);
      if (a.hasAttribute("download")) {
        trackEvent(`download-${url.pathname.split("/").pop()}`, "Download");
      } else if (url.origin !== window.location.origin && /^https?:$/.test(url.protocol)) {
        trackEvent(`saida-${url.hostname}`, "Link externo");
      }
    };
    window.addEventListener("beforeprint", aoImprimir);
    document.addEventListener("click", aoClicar, true);
    return () => {
      window.removeEventListener("beforeprint", aoImprimir);
      document.removeEventListener("click", aoClicar, true);
    };
  }, []);
  const previousPath = useRef<string>("");

  useEffect(() => {
    if (location === previousPath.current) return;
    previousPath.current = location;
    // O script é "async": tenta agora e de novo depois de carregar.
    const send = () => gc()?.count({ path: location, title: document.title });
    if (gc()) send();
    else window.addEventListener("load", send, { once: true });
  }, [location]);
}

export function trackEvent(name: string, title?: string) {
  gc()?.count({ path: name, title: title ?? name, event: true });
}
