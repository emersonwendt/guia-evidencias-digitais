import type { LucideIcon } from "lucide-react";
import { ArrowDown } from "lucide-react";

export type ItemIndice = { id: string; rotulo: string; detalhe?: string; icone: LucideIcon; urgente?: boolean };

/**
 * Na tela: cartões "Qual é a sua situação?" que levam à seção.
 * Na impressão: sumário numerado.
 */
export default function Indice({ titulo, itens }: { titulo: string; itens: ItemIndice[] }) {
  return (
    <nav aria-label={titulo} className="indice">
      <div className="print:hidden">
        <h2 className="mb-4 text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
          {titulo}
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {itens.map(({ id, rotulo, detalhe, icone: Icone, urgente }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`group flex h-full items-start gap-3 rounded-xl border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-md ${
                  urgente ? "border-destructive/40 bg-destructive/5" : ""
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                    urgente ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"
                  }`}
                >
                  <Icone className="h-5 w-5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold leading-snug group-hover:text-primary">{rotulo}</span>
                  {detalhe && <span className="mt-0.5 block text-sm text-muted-foreground">{detalhe}</span>}
                </span>
                <ArrowDown className="mt-1 h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="print-sumario hidden print:block">
        <h2>Sumário</h2>
        <ol>
          {itens.map((i) => (
            <li key={i.id}>
              <a href={`#${i.id}`}>{i.rotulo}</a>
              {i.detalhe && <span> — {i.detalhe}</span>}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
