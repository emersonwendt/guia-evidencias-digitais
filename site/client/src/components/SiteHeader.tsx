import { Link, useLocation } from "wouter";
import { Shield, Menu, X } from "lucide-react";
import { useState } from "react";
import MarcaInstituto from "./MarcaInstituto";

const LINKS = [
  { href: "/vitimas", rotulo: "Sou vítima" },
  { href: "/policiais", rotulo: "Sou policial" },
  { href: "/feedback", rotulo: "Sugestões" },
];

/** Cabeçalho único de todas as páginas. */
export default function SiteHeader() {
  const [location] = useLocation();
  const [aberto, setAberto] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur-sm">
      <div className="container flex items-center justify-between gap-4 py-3">
        <Link href="/" className="flex items-center gap-3 rounded-lg hover:opacity-90">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Shield className="h-6 w-6" />
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-bold" style={{ fontFamily: "var(--font-display)" }}>
              Guia de Evidências Digitais
            </span>
            <span className="block text-xs text-muted-foreground">Protegendo provas, garantindo justiça</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                location === l.href ? "bg-primary text-primary-foreground" : "hover:bg-primary/10 hover:text-primary"
              }`}
            >
              {l.rotulo}
            </Link>
          ))}
          <span className="ml-3 border-l pl-4">
            <MarcaInstituto legenda="Projeto complementar do" />
          </span>
        </nav>

        <button
          type="button"
          className="rounded-lg p-2 md:hidden"
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={aberto}
          onClick={() => setAberto(!aberto)}
        >
          {aberto ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {aberto && (
        <nav className="container flex flex-col gap-1 border-t py-3 md:hidden" aria-label="Principal (celular)">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setAberto(false)}
              className={`rounded-lg px-3 py-2.5 font-medium ${location === l.href ? "bg-primary/10 text-primary" : ""}`}
            >
              {l.rotulo}
            </Link>
          ))}
          <div className="px-3 pt-2">
            <MarcaInstituto legenda="Projeto complementar do" />
          </div>
        </nav>
      )}
    </header>
  );
}
