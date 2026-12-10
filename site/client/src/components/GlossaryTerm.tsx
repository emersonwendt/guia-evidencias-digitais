import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { getGlossaryDefinition } from "@/lib/glossary";
import { HelpCircle } from "lucide-react";

interface GlossaryTermProps {
  term: string;
  children?: React.ReactNode;
  className?: string;
}

/**
 * Componente que envolve um termo técnico com tooltip explicativo
 * Uso: <GlossaryTerm term="hash">hash</GlossaryTerm>
 */
export function GlossaryTerm({ term, children, className = "" }: GlossaryTermProps) {
  const definition = getGlossaryDefinition(term);

  // Se não houver definição, retorna apenas o texto sem tooltip
  if (!definition) {
    return <span className={className}>{children || term}</span>;
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span
          className={`inline-flex items-center gap-1 cursor-help border-b border-dotted border-primary/50 hover:border-primary transition-colors ${className}`}
        >
          {children || term}
          <HelpCircle className="h-3 w-3 text-primary/70 inline" />
        </span>
      </TooltipTrigger>
      <TooltipContent className="max-w-xs md:max-w-sm bg-popover text-popover-foreground border shadow-lg">
        <p className="text-sm leading-relaxed">{definition}</p>
      </TooltipContent>
    </Tooltip>
  );
}

/**
 * Componente simplificado para usar apenas o termo (sem children customizado)
 * Uso: <GT term="blockchain" />
 */
export function GT({ term, className }: { term: string; className?: string }) {
  return <GlossaryTerm term={term} className={className}>{term}</GlossaryTerm>;
}
