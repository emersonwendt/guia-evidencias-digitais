import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Shield, ArrowLeft } from "lucide-react";
import FeedbackForm from "@/components/FeedbackForm";
import { Separator } from "@/components/ui/separator";
import DelegaciasDropdown from "@/components/DelegaciasDropdown";

import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
export default function Feedback() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      {/* Main Content */}
      <main className="flex-1">
        <div className="container py-12">
          {/* Breadcrumb */}
          <div className="mb-8">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Voltar para Início
              </Button>
            </Link>
          </div>

          {/* Hero */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Feedback e Sugestões
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Este guia é um projeto em constante evolução. Sua experiência e conhecimento são essenciais para torná-lo cada vez mais útil e preciso.
            </p>
          </div>

          {/* Formulário */}
          <div className="max-w-2xl mx-auto">
            <FeedbackForm />
          </div>

          {/* Informações Adicionais */}
          <div className="max-w-2xl mx-auto mt-12 space-y-6">
            <div className="bg-accent/20 p-6 rounded-lg">
              <h3 className="font-semibold text-foreground mb-3">Por que seu feedback é importante?</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✓ <strong>Vítimas:</strong> Seus relatos ajudam a identificar dificuldades práticas na preservação de evidências.</li>
                <li>✓ <strong>Policiais:</strong> Suas experiências operacionais aprimoram os protocolos e checklists.</li>
                <li>✓ <strong>Pesquisadores:</strong> Suas contribuições acadêmicas fortalecem a fundamentação teórica.</li>
                <li>✓ <strong>Todos:</strong> Juntos, construímos um guia mais completo, acessível e eficaz.</li>
              </ul>
            </div>

            <div className="text-center text-sm text-muted-foreground">
              <p>
                Este projeto é baseado em pesquisa acadêmica conduzida por <strong>Emerson Wendt</strong> e colaboradores.
              </p>
              <p className="mt-2">
                Para mais informações sobre a pesquisa, consulte as referências bibliográficas nas páginas de conteúdo.
              </p>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
