import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";
import { useLocation } from "wouter";
import { trackEvent, marcarImpressaoPeloBotao } from "@/hooks/useAnalytics";

/**
 * Gera o PDF pela impressão do navegador ("Salvar como PDF").
 * - victims/police: imprime a página atual (folha de estilo @media print em index.css).
 * - complete: abre /imprimir, que reúne as duas páginas e chama a impressão.
 */
export function DownloadPdfButton({
  type,
  label,
  variant = "default",
  size = "default",
}: {
  type: "complete" | "victims" | "police";
  label?: string;
  variant?: "default" | "outline" | "secondary";
  size?: "default" | "sm" | "lg";
}) {
  const [, navigate] = useLocation();

  const handleClick = () => {
    trackEvent(`pdf-${type}`, "Salvar em PDF");
    marcarImpressaoPeloBotao();
    if (type === "complete") {
      navigate("/imprimir");
      return;
    }
    window.print();
  };

  const defaultLabels = {
    complete: "Salvar Guia Completo em PDF",
    victims: "Salvar Guia para Vítimas em PDF",
    police: "Salvar Guia para Policiais em PDF",
  };

  return (
    <Button onClick={handleClick} variant={variant} size={size} className="print:hidden">
      <Printer className="mr-2 h-4 w-4" />
      {label || defaultLabels[type]}
    </Button>
  );
}
