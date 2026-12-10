import { useEffect } from "react";
import { useLocation } from "wouter";
import { PAGINAS, seoDaRota } from "@/seo";

function definirMeta(seletor: string, atributo: string, valor: string) {
  const el = document.head.querySelector(seletor);
  if (el) el.setAttribute(atributo, valor);
}

/** Mantém título, descrição, canonical e Open Graph em dia ao navegar entre as páginas. */
export function useSeo() {
  const [location] = useLocation();

  useEffect(() => {
    if (!PAGINAS[location]) return; // /imprimir e 404 mantêm o que já está
    const s = seoDaRota(location);
    document.title = s.titulo;
    definirMeta('meta[name="description"]', "content", s.descricao);
    definirMeta('link[rel="canonical"]', "href", s.url);
    definirMeta('meta[property="og:url"]', "content", s.url);
    definirMeta('meta[property="og:title"]', "content", s.titulo);
    definirMeta('meta[property="og:description"]', "content", s.descricao);
    definirMeta('meta[name="twitter:title"]', "content", s.titulo);
    definirMeta('meta[name="twitter:description"]', "content", s.descricao);
  }, [location]);
}
