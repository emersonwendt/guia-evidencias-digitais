/**
 * Título, descrição e trilha de cada página.
 * Usado no navegador (hooks/useSeo.ts) e na pré-renderização (scripts/prerender.mjs),
 * para que cada endereço chegue ao Google com o próprio título, descrição e canonical.
 */
export const SITE = "https://guiadeevidencias.com.br";
export const NOME = "Guia de Evidências Digitais";

export type PaginaSeo = {
  titulo: string;
  descricao: string;
  /** Nome curto da página na trilha (BreadcrumbList). */
  trilha?: string;
};

export const PAGINAS: Record<string, PaginaSeo> = {
  "/": {
    titulo: "Guia de Evidências Digitais: como preservar provas de crimes na internet",
    descricao:
      "Orientações gratuitas para vítimas de golpes e crimes na internet preservarem as provas (prints, conversas, links, PIX) e protocolo de coleta inicial de evidências digitais para policiais.",
  },
  "/vitimas": {
    titulo: "Fui vítima de um crime na internet. E agora? | Guia de Evidências Digitais",
    descricao:
      "Passo a passo para vítimas de golpe do PIX, perfil falso, invasão de conta, extorsão e outros crimes na internet: como guardar prints, conversas e links antes de registrar a ocorrência.",
    trilha: "Vítimas",
  },
  "/policiais": {
    titulo: "Protocolo de coleta inicial de evidências digitais para policiais | Guia de Evidências Digitais",
    descricao:
      "Fluxograma, checklist e normativas para o primeiro atendimento à vítima de crime cibernético: preservação forense, cadeia de custódia e pedidos de preservação às plataformas.",
    trilha: "Policiais",
  },
  "/feedback": {
    titulo: "Sugestões e correções | Guia de Evidências Digitais",
    descricao:
      "Envie sugestões, correções e relatos de uso do Guia de Evidências Digitais, projeto aberto do Instituto Codex Zero.",
    trilha: "Sugestões",
  },
};

export function seoDaRota(caminho: string): PaginaSeo & { url: string } {
  const p = PAGINAS[caminho] ?? PAGINAS["/"];
  return { ...p, url: caminho === "/" ? `${SITE}/` : `${SITE}${caminho}` };
}
