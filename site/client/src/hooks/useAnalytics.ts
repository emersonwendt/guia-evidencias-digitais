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

export function usePageTracking() {
  const [location] = useLocation();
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
