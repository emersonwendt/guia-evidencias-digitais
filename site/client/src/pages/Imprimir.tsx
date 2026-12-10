import { useEffect } from "react";
import Vitimas from "./Vitimas";
import Policiais from "./Policiais";

/** Guia completo para "Salvar como PDF": as duas páginas em sequência, impressão automática. */
export default function Imprimir() {
  useEffect(() => {
    document.title = "Guia de Evidências Digitais - Guia completo";
    const t = setTimeout(() => window.print(), 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="imprimir-completo">
      <Vitimas />
      <div className="print:break-before-page" />
      <Policiais />
    </div>
  );
}
