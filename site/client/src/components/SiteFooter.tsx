import { Link } from "wouter";
import { Shield, ExternalLink, MessageSquare } from "lucide-react";
import DelegaciasDropdown from "./DelegaciasDropdown";
import MarcaInstituto from "./MarcaInstituto";

const CANAIS = [
  { href: "https://new.safernet.org.br/denuncie", rotulo: "SaferNet Brasil" },
  { href: "https://www.gov.br/mj/pt-br/canais-de-denuncias", rotulo: "Canais de Denúncia (Ministério da Justiça)" },
  { href: "https://www.gov.br/mdh/pt-br/disque100", rotulo: "Disque 100 (Direitos Humanos)" },
  { href: "https://www.gov.br/mulheres/pt-br/ligue180", rotulo: "Ligue 180 (Violência contra a Mulher)" },
];

const RECURSOS = [
  { href: "https://www.instagram.com/osintecachaca", rotulo: "Comunidade Osint & Cachaça" },
  { href: "https://delbarreto.app", rotulo: "Prof. Alesandro Barreto" },
  { href: "https://www.gov.br/pf/pt-br", rotulo: "Polícia Federal" },
  { href: "https://www.gov.br/anpd/pt-br", rotulo: "ANPD - Autoridade Nacional de Proteção de Dados" },
];

function LinkExterno({ href, rotulo }: { href: string; rotulo: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-start gap-1.5 text-muted-foreground transition-colors hover:text-primary"
    >
      <span>{rotulo}</span>
      <ExternalLink className="mt-1 h-3 w-3 shrink-0 opacity-60" aria-hidden />
    </a>
  );
}

/** Rodapé único de todas as páginas. */
export default function SiteFooter() {
  return (
    <footer className="mt-12 border-t bg-card">
      <div className="container py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-primary" />
              <span className="font-bold" style={{ fontFamily: "var(--font-display)" }}>
                Guia de Evidências Digitais
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Material educativo e gratuito, baseado em pesquisa acadêmica, para apoiar vítimas de crimes na internet e
              profissionais de segurança pública.
            </p>
            <MarcaInstituto tamanho="md" />
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Delegacias Virtuais</h4>
            <DelegaciasDropdown />
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Canais de Denúncia</h4>
            <ul className="space-y-2 text-sm">
              {CANAIS.map((c) => (
                <li key={c.href}>
                  <LinkExterno {...c} />
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Recursos Adicionais</h4>
            <ul className="space-y-2 text-sm">
              {RECURSOS.map((c) => (
                <li key={c.href}>
                  <LinkExterno {...c} />
                </li>
              ))}
              <li>
                <Link href="/feedback" className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline">
                  <MessageSquare className="h-4 w-4" aria-hidden />
                  Enviar sugestão
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t pt-6 text-center text-sm text-muted-foreground md:flex-row md:text-left">
          <p>
            © 2026 Guia de Evidências Digitais, por{" "}
            <a
              href="https://www.linkedin.com/in/emersonwendt/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline-offset-2 hover:text-primary hover:underline"
            >
              Emerson Wendt
            </a>
            . Este guia não substitui a orientação de um advogado ou da autoridade policial.
          </p>
          <p>
            Projeto complementar do{" "}
            <a
              href="https://codexzero.org.br"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline-offset-2 hover:text-primary hover:underline"
            >
              Instituto Codex Zero
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
