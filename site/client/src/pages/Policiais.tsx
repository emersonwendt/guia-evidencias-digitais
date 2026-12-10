import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shield, ArrowLeft, Download, Globe, FileText, AlertCircle } from "lucide-react";
import { GlossaryTerm } from "@/components/GlossaryTerm";
import { Link } from "wouter";
import { Separator } from "@/components/ui/separator";
import DelegaciasDropdown from "@/components/DelegaciasDropdown";
import ShareButtons from "@/components/ShareButtons";
import { DownloadPdfButton } from "@/components/DownloadPdfButton";

import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Indice from "@/components/Indice";
import PrintCapa from "@/components/PrintCapa";
import { Workflow, Scale, Fingerprint, ClipboardCheck, BookOpen } from "lucide-react";
export default function Policiais() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <PrintCapa publico="Protocolo para policiais" titulo="Coleta inicial de evidências digitais com a vítima" subtitulo="Fluxograma operacional, checklist, normativas e preservação forense para o primeiro atendimento." qr="/images/qr-policiais.svg" />
      <SiteHeader />

      {/* Hero */}
      <section data-print="ocultar" className="py-12 bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="container max-w-5xl">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Shield className="h-4 w-4" />
              Protocolo Profissional
            </div>
            <h1 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
              Protocolo de Coleta Inicial de Evidências Digitais
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Fluxograma operacional e checklist para o primeiro contato com a vítima de cibercrime
            </p>
            <div className="flex justify-center pt-4">
              <DownloadPdfButton type="police" variant="outline" size="lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container max-w-5xl space-y-8">
          {/* Info Alert */}
          <Alert className="border-primary/50 bg-primary/5">
            <AlertCircle className="h-5 w-5 text-primary" />
            <AlertTitle className="text-lg font-semibold">Importância do Protocolo</AlertTitle>
            <AlertDescription className="text-base">
              A fase inicial da coleta de evidências é crítica. A orientação adequada da vítima na preservação de dados voláteis é fundamental para garantir a integridade da <GlossaryTerm term="cadeia de custódia">cadeia de custódia</GlossaryTerm> e o sucesso da investigação.
            </AlertDescription>
          </Alert>

          {/* Share Buttons */}
          <Indice
            titulo="Neste protocolo"
            itens={[
              { id: "protocolo", rotulo: "Fluxograma e checklist operacional", detalhe: "As três fases do primeiro contato", icone: Workflow, urgente: true },
              { id: "normativas", rotulo: "Normativas e POPs oficiais", detalhe: "SENASP 82/2014, POP 2024, CNMP", icone: Scale },
              { id: "preservacao", rotulo: "Preservação forense digital", detalhe: "Hash, UTC, logs PIX, LGPD", icone: Fingerprint },
              { id: "conformidade", rotulo: "Cadeia de custódia", detalhe: "Checklist de conformidade", icone: ClipboardCheck },
              { id: "fundamentacao", rotulo: "Fundamentação teórica", detalhe: "Referências do protocolo", icone: BookOpen },
            ]}
          />

          <ShareButtons 
            title="Guia de Evidências Digitais - Para Policiais"
            description="Protocolo profissional de coleta inicial de evidências digitais com fluxograma operacional e checklist. Baseado em pesquisa acadêmica."
          />

          {/* Tabs for Language Selection */}
          <Tabs id="protocolo" defaultValue="pt" className="w-full scroll-mt-24">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
              <TabsTrigger value="pt" className="flex items-center gap-2">
                <Globe className="h-4 w-4" />
                Português
              </TabsTrigger>
              <TabsTrigger value="en" className="flex items-center gap-2">
                <Globe className="h-4 w-4" />
                English
              </TabsTrigger>
            </TabsList>

            {/* Portuguese Content */}
            <TabsContent value="pt" className="space-y-8 mt-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>
                    Fluxograma do Protocolo
                  </CardTitle>
                  <CardDescription>
                    Guia visual das três fases: Acolhimento e Estabilização, Preservação Guiada e Formalização e Custódia
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-accent/20 rounded-lg p-4 border">
                    <img 
                      src="/images/fluxograma_protocolo_web.png" 
                      alt="Fluxograma do Protocolo de Coleta de Evidências Digitais em Português"
                      className="w-full h-auto rounded"
                    />
                  </div>
                  <div className="mt-4 flex justify-center">
                    <a href="/images/fluxograma_protocolo.png" download="fluxograma_protocolo.png">
                      <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Baixar Fluxograma (PNG)
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* Checklist */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>
                    Checklist Operacional
                  </CardTitle>
                  <CardDescription>
                    Lista de verificação para uso durante o atendimento
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Phase 1 */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-primary flex items-center gap-2">
                      <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">1</div>
                      Fase 1: Acolhimento e Estabilização
                    </h3>
                    <div className="pl-8 space-y-2">
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Orientar a vítima: <strong>NÃO APAGAR NADA</strong> (mensagens, e-mails, perfis)</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Instruir: <strong>CESSAR INTERAÇÃO</strong> com o suspeito</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Se houver risco de acesso remoto: orientar <strong>Modo Avião</strong> ou desconectar da rede</span>
                      </label>
                    </div>
                  </div>

                  <Separator />

                  {/* Phase 2 */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-primary flex items-center gap-2">
                      <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</div>
                      Fase 2: Preservação Guiada de Evidências
                    </h3>
                    <div className="pl-8 space-y-2">
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Guiar: Capturas de tela <strong>QUALIFICADAS</strong> (incluir data, hora, URL, perfil)</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span><strong>Conversas:</strong> Orientar exportação de histórico completo (WhatsApp/Telegram com mídias)</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span><strong>E-mails:</strong> Orientar salvamento completo incluindo CABEÇALHO (header)</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span><strong>Transações:</strong> Orientar salvamento de comprovantes (PIX, boletos, extratos)</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span><strong>Redes Sociais:</strong> Orientar documentação de perfis (prints com data/hora)</span>
                      </label>
                    </div>
                  </div>

                  <Separator />

                  {/* Phase 3 */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-primary flex items-center gap-2">
                      <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">3</div>
                      Fase 3: Formalização e <GlossaryTerm term="cadeia de custódia">Cadeia de Custódia</GlossaryTerm>
                    </h3>
                    <div className="pl-8 space-y-2">
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Orientar transferência segura: e-mail, nuvem ou presencial <strong>SEM COMPRESSÃO</strong></span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Registrar <strong>DETALHADAMENTE</strong> no Boletim de Ocorrência todo material recebido</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Calcular <strong><GlossaryTerm term="hash SHA-256">HASH SHA-256</GlossaryTerm></strong> dos arquivos digitais</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Registrar códigos <GlossaryTerm term="hash">hash</GlossaryTerm> - <strong><GlossaryTerm term="cadeia de custódia">CADEIA DE CUSTÓDIA</GlossaryTerm></strong> iniciada</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Orientar vítima: Trocar senhas + ativar <strong>2FA</strong></span>
                      </label>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* English Content */}
            <TabsContent value="en" className="space-y-8 mt-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>
                    Protocol Flowchart
                  </CardTitle>
                  <CardDescription>
                    Visual guide of the three phases: Reception and Stabilization, Guided Preservation, and Formalization and Custody
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-accent/20 rounded-lg p-4 border">
                    <img 
                      src="/images/flowchart_protocol_en_web.png" 
                      alt="Digital Evidence Collection Protocol Flowchart in English"
                      className="w-full h-auto rounded"
                    />
                  </div>
                  <div className="mt-4 flex justify-center">
                    <a href="/images/flowchart_protocol_en.png" download="flowchart_protocol_en.png">
                      <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Download Flowchart (PNG)
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* Checklist in English */}
              <Card id="normativas" className="scroll-mt-24">
                <CardHeader>
                  <CardTitle className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>
                    Operational Checklist
                  </CardTitle>
                  <CardDescription>
                    Verification list for use during victim assistance
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Phase 1 */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-primary flex items-center gap-2">
                      <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">1</div>
                      Phase 1: Reception and Stabilization
                    </h3>
                    <div className="pl-8 space-y-2">
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Instruct victim: <strong>DO NOT DELETE ANYTHING</strong> (messages, emails, profiles)</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Instruct: <strong>CEASE INTERACTION</strong> with the suspect</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>If there is risk of remote access: instruct <strong>Airplane Mode</strong> or disconnect from network</span>
                      </label>
                    </div>
                  </div>

                  <Separator />

                  {/* Phase 2 */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-primary flex items-center gap-2">
                      <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</div>
                      Phase 2: Guided Evidence Preservation
                    </h3>
                    <div className="pl-8 space-y-2">
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Guide: <strong>QUALIFIED</strong> screenshots (include date, time, URL, profile)</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span><strong>Conversations:</strong> Instruct export of complete history (WhatsApp/Telegram with media)</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span><strong>Emails:</strong> Instruct complete save including HEADER</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span><strong>Transactions:</strong> Instruct save receipts (transfers, invoices, statements)</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span><strong>Social Media:</strong> Instruct profile documentation (screenshots with date/time)</span>
                      </label>
                    </div>
                  </div>

                  <Separator />

                  {/* Phase 3 */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-primary flex items-center gap-2">
                      <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">3</div>
                      Phase 3: Formalization and Chain of Custody
                    </h3>
                    <div className="pl-8 space-y-2">
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Instruct secure transfer: email, cloud or in-person <strong>WITHOUT COMPRESSION</strong></span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Record <strong>THOROUGHLY</strong> in Police Report all received material</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Calculate <strong>SHA-256 HASH</strong> of digital files</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Record hash codes - <strong>CHAIN OF CUSTODY</strong> initiated</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Instruct victim: Change passwords + enable <strong>2FA</strong></span>
                      </label>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Normativas e POPs Oficiais */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>
                Normativas e POPs Oficiais
              </CardTitle>
              <CardDescription>
                Protocolos Operacionais Padrão e legislação sobre cadeia de custódia de evidências digitais no Brasil
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Portaria SENASP 82/2014 */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-primary">Portaria SENASP Nº 82/2014</h3>
                <p className="text-sm text-muted-foreground">
                  Estabelece as diretrizes nacionais sobre os procedimentos a serem observados no tocante à cadeia de custódia de vestígios.
                </p>
                <div className="bg-accent/20 p-4 rounded-lg space-y-2 text-sm">
                  <p><strong>Definição de Cadeia de Custódia:</strong></p>
                  <p className="italic">
                    "Conjunto de todos os procedimentos utilizados para manter e documentar a história cronológica do vestígio, para rastrear sua posse e manuseio a partir de seu reconhecimento até o descarte."
                  </p>
                  <p className="mt-3"><strong>9 Etapas Padronizadas:</strong></p>
                  <ol className="list-decimal pl-6 space-y-1">
                    <li>Reconhecimento</li>
                    <li>Fixação</li>
                    <li>Coleta</li>
                    <li>Acondicionamento</li>
                    <li>Transporte</li>
                    <li>Recebimento</li>
                    <li>Processamento</li>
                    <li>Armazenamento</li>
                    <li>Descarte</li>
                  </ol>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <a href="https://sintse.tse.jus.br/documentos/2014/Jul/18/diario-oficial-da-uniao-secao-1/portaria-no-82-de-16-de-julho-de-2014-estabelece" target="_blank" rel="noopener noreferrer">
                    <FileText className="mr-2 h-4 w-4" />
                    Acessar Portaria Completa
                  </a>
                </Button>
              </div>

              <Separator />

              {/* POP Informática Forense 2024 */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-primary">POP Informática Forense 2024 - Ministério da Justiça</h3>
                <p className="text-sm text-muted-foreground">
                  Procedimentos Operacionais Padrão - Perícia Criminal (Volume 5): Informática Forense. Atualizado em 2024 pela SENASP.
                </p>
                <div className="bg-accent/20 p-4 rounded-lg space-y-2 text-sm">
                  <p><strong>Áreas Cobertas:</strong></p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Exame pericial de mídias de armazenamento computacional</li>
                    <li>Exame de dispositivos móveis</li>
                    <li>Análise de dados telefônicos</li>
                    <li>Análise de dados bancários</li>
                    <li>Correlação de fontes de dados</li>
                  </ul>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <a href="https://www.gov.br/mj/pt-br/assuntos/sua-seguranca/seguranca-publica/analise-e-pesquisa/pop/pop-pericia-criminal-2024-informatica-forense-vol-5-pdf.pdf" target="_blank" rel="noopener noreferrer">
                    <FileText className="mr-2 h-4 w-4" />
                    Acessar POP Completo (69 páginas)
                  </a>
                </Button>
              </div>

              <Separator />

              {/* Proposta CNMP 2025 */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-primary">Proposta CNMP 2025 - Laboratórios Forenses Digitais</h3>
                <p className="text-sm text-muted-foreground">
                  Proposta de Resolução do Conselho Nacional do Ministério Público para disciplinar regras gerais para laboratórios forenses digitais e centrais de custódia.
                </p>
                <div className="bg-accent/20 p-4 rounded-lg space-y-2 text-sm">
                  <p><strong>Principais Diretrizes:</strong></p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Obrigatoriedade de centrais de custódia em todos os MPs</li>
                    <li>Prazo de 1 ano para implementação</li>
                    <li>Requisitos de infraestrutura física e lógica</li>
                    <li>Capacitação permanente de membros e servidores</li>
                    <li>Sistemas informatizados para controle da cadeia de custódia</li>
                  </ul>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <a href="https://www.cnmp.mp.br/portal/todas-as-noticias/19110-conselheira-do-cnmp-apresenta-proposta-que-disciplina-regras-para-os-laboratorios-forenses-digitais-e-para-as-centrais-de-custodia-no-ministerio-publico" target="_blank" rel="noopener noreferrer">
                    <FileText className="mr-2 h-4 w-4" />
                    Saiba Mais sobre a Proposta
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Preservação Forense Digital */}
          <Card id="preservacao" className="scroll-mt-24">
            <CardHeader>
              <CardTitle className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>
                Preservação Forense Digital: Aspectos Técnicos
              </CardTitle>
              <CardDescription>
                Orientações técnicas para coleta, preservação e cadeia de custódia de evidências digitais, com foco em transações PIX e logs de sistemas
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Princípio Central */}
              <Alert className="border-primary/50 bg-primary/5">
                <AlertCircle className="h-5 w-5 text-primary" />
                <AlertTitle className="text-lg">Princípio Regulatório Central (Banco Central)</AlertTitle>
                <AlertDescription className="text-base">
                  O requisito regulatório central é a <strong>capacidade de reconstruir integralmente uma transação</strong>, seus acessos e decisões associadas. Logs não são meros requisitos operacionais, mas instrumentos de rastreabilidade, auditoria e reconstrução de eventos.
                </AlertDescription>
              </Alert>

              {/* Hash Criptográfico */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-primary">1. Hash Criptográfico (Integridade)</h3>
                <p className="text-sm text-muted-foreground">
                  O hash criptográfico é a "impressão digital" da evidência digital, garantindo que não houve alteração desde a coleta.
                </p>
                <div className="bg-accent/20 p-4 rounded-lg space-y-2 text-sm">
                  <p><strong>Procedimento obrigatório:</strong></p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li><strong>Algoritmo:</strong> SHA-256 (mínimo recomendado)</li>
                    <li><strong>Momento:</strong> Imediatamente após a coleta/extração</li>
                    <li><strong>Registro:</strong> <GlossaryTerm term="hash">Hash</GlossaryTerm> deve constar no auto de apreensão e <GlossaryTerm term="laudo pericial">laudo pericial</GlossaryTerm></li>
                    <li><strong>Verificação:</strong> Recalcular o hash antes de cada análise para confirmar integridade</li>
                  </ul>
                  <p className="mt-3 italic text-muted-foreground">
                    Exemplo: Um arquivo de 1GB sempre gerará o mesmo <GlossaryTerm term="hash SHA-256">hash SHA-256</GlossaryTerm>. Qualquer alteração mínima (1 byte) produzirá <GlossaryTerm term="hash">hash</GlossaryTerm> completamente diferente.
                  </p>
                </div>
              </div>

              <Separator />

              {/* Timestamp UTC */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-primary">2. <GlossaryTerm term="timestamp UTC">Timestamp UTC</GlossaryTerm> (Rastreabilidade Temporal)</h3>
                <p className="text-sm text-muted-foreground">
                  Registro preciso de data e hora em formato universal (UTC) é essencial para correlação de eventos e reconstrução cronológica.
                </p>
                <div className="bg-accent/20 p-4 rounded-lg space-y-2 text-sm">
                  <p><strong>Boas práticas:</strong></p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li><strong>Padrão UTC:</strong> Sempre registrar em UTC (Tempo Universal Coordenado), não em horário local</li>
                    <li><strong>Formato:</strong> ISO 8601 (ex: 2026-01-29T16:45:30Z)</li>
                    <li><strong>Sincronização:</strong> Verificar se sistemas estão sincronizados com NTP (Network Time Protocol)</li>
                    <li><strong>Documentação:</strong> Registrar fuso horário local para conversão quando necessário</li>
                  </ul>
                  <p className="mt-3 italic text-muted-foreground">
                    Importante: Brasil tem 4 fusos horários. UTC evita ambiguidades em investigações interestaduais.
                  </p>
                </div>
              </div>

              <Separator />

              {/* Logs de Transações PIX */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-primary">3. Logs de Transações PIX (Alto Valor Probatório)</h3>
                <p className="text-sm text-muted-foreground">
                  Em investigações envolvendo PIX, diversos tipos de logs devem ser solicitados às instituições financeiras e ao Banco Central.
                </p>
                <div className="bg-accent/20 p-4 rounded-lg space-y-3 text-sm">
                  <p><strong>Tipos de logs e responsáveis:</strong></p>
                  
                  <div className="space-y-2">
                    <p className="font-semibold">a) Logs de Autenticação e Acesso</p>
                    <p className="text-muted-foreground">Responsável: Instituição participante do PIX</p>
                    <ul className="list-disc pl-6 space-y-1">
                      <li>Login/logout, MFA (autenticação multifator)</li>
                      <li>IP de origem, identificador de dispositivo</li>
                      <li>Contas técnicas e administrativas</li>
                      <li><strong>Finalidade:</strong> Identificar uso indevido, engenharia social, abuso de privilégio</li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <p className="font-semibold">b) Mensagens PIX (ICOM/SPI)</p>
                    <p className="text-muted-foreground">Responsável: Instituições pagadora e recebedora</p>
                    <ul className="list-disc pl-6 space-y-1">
                      <li>Mensagens XML completas (<code>&lt;envelope&gt;</code>)</li>
                      <li>Identificadores: PI-EndToEndId, PI-PayerId</li>
                      <li>Timestamp, valor, status de liquidação</li>
                      <li><strong>Retenção obrigatória:</strong> 10 anos</li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <p className="font-semibold">c) Logs de API PIX/Gateways</p>
                    <p className="text-muted-foreground">Responsável: Instituição participante e/ou Gateway</p>
                    <ul className="list-disc pl-6 space-y-1">
                      <li>Request/response, payload ou hash</li>
                      <li>Headers HTTP, IP de origem</li>
                      <li>Certificados mTLS utilizados</li>
                      <li><strong>Retenção:</strong> 2 anos (consultas) / 10 anos (incidentes)</li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <p className="font-semibold">d) DICT (Diretório de Identificadores)</p>
                    <p className="text-muted-foreground">Responsável: Instituição participante do PIX</p>
                    <ul className="list-disc pl-6 space-y-1">
                      <li>Criação, portabilidade, reivindicação de chaves</li>
                      <li>Marcação de fraude, MED (Mecanismo Especial de Devolução)</li>
                      <li><strong>Retenção:</strong> Consultas 2 anos / Escritas 10 anos</li>
                    </ul>
                  </div>
                </div>
                <div className="bg-primary/10 p-3 rounded border border-primary/30 text-sm">
                  <p className="font-semibold text-primary mb-1">⚠️ Importante:</p>
                  <p>O Banco Central <strong>não é repositório primário</strong> de logs operacionais. Cada PSP (Provedor de Serviços de Pagamento) é responsável por armazenar seus próprios registros. Solicite ao Banco Central apenas confirmação de liquidação no SPI e <GlossaryTerm term="metadados">metadados</GlossaryTerm> institucionais.</p>
                </div>
              </div>

              <Separator />

              {/* Responsável Técnico */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-primary">4. Extração por Responsável Técnico Identificado</h3>
                <p className="text-sm text-muted-foreground">
                  A <GlossaryTerm term="cadeia de custódia">cadeia de custódia</GlossaryTerm> exige identificação clara de todos os responsáveis pela coleta, transporte e análise das evidências.
                </p>
                <div className="bg-accent/20 p-4 rounded-lg space-y-2 text-sm">
                  <p><strong>Documentação obrigatória:</strong></p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li><strong>Identificação:</strong> Nome completo, matrícula, cargo do responsável pela extração</li>
                    <li><strong>Data/hora:</strong> Momento exato da coleta (UTC)</li>
                    <li><strong>Sistema de origem:</strong> Descrição técnica do sistema/dispositivo</li>
                    <li><strong>Método:</strong> Ferramenta e procedimento utilizados na extração</li>
                    <li><strong>Transferência:</strong> Registro de cada transferência de custódia</li>
                  </ul>
                  <p className="mt-3 font-semibold text-primary">Base legal: CPP Art. 158-A (Lei 13.964/2019 - Pacote Anticrime)</p>
                </div>
              </div>

              <Separator />

              {/* LGPD */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-primary">5. LGPD e Logs de Investigação</h3>
                <p className="text-sm text-muted-foreground">
                  A Lei Geral de Proteção de Dados (LGPD) não impede a coleta e retenção de logs para fins investigativos.
                </p>
                <div className="bg-accent/20 p-4 rounded-lg space-y-2 text-sm">
                  <p><strong>Base legal predominante (Lei 13.709/2018):</strong></p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li><strong>Art. 7º, II:</strong> Cumprimento de obrigação legal ou regulatória</li>
                    <li><strong>Art. 16, I:</strong> Conservação para cumprimento de obrigação legal</li>
                    <li><strong>Art. 46:</strong> Segurança da informação</li>
                    <li><strong>Art. 6º:</strong> Necessidade, finalidade e minimização</li>
                  </ul>
                  <p className="mt-3 font-semibold text-primary">Conclusão: Logs investigativos não são opcionais e não dependem de consentimento.</p>
                </div>
              </div>

              <Separator />

              {/* Checklist Ordem Judicial */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-primary">6. Checklist para Ordem Judicial (Transações PIX)</h3>
                <p className="text-sm text-muted-foreground">
                  Ao solicitar evidências digitais via ordem judicial, especifique claramente os dados necessários.
                </p>
                <div className="bg-accent/20 p-4 rounded-lg space-y-3 text-sm">
                  <p><strong>Solicitar à instituição financeira (pagadora e recebedora):</strong></p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Logs de autenticação e autorização (usuários e admins)</li>
                    <li>Logs de API PIX relacionados à transação específica</li>
                    <li>Mensagens ICOM/SPI completas (XML <code>&lt;envelope&gt;</code>)</li>
                    <li>Registros DICT associados à chave PIX</li>
                    <li>Hash SHA-256 e metadados de integridade</li>
                    <li>Janela temporal delimitada (em UTC)</li>
                  </ul>
                  
                  <p className="mt-3"><strong>Solicitar ao gateway de pagamento (se aplicável):</strong></p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Logs de API e roteamento</li>
                    <li>Correlação entre requisição do cliente e chamada PIX</li>
                    <li>Certificados e mTLS utilizados</li>
                  </ul>
                  
                  <p className="mt-3"><strong>Solicitar ao Banco Central (via ofício):</strong></p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Confirmação de liquidação no SPI</li>
                    <li>Metadados institucionais da transação</li>
                  </ul>
                </div>
              </div>

              {/* Referência */}
              <div className="bg-primary/10 p-4 rounded border border-primary/30 text-sm">
                <p className="font-semibold text-primary mb-2">📚 Fontes Técnicas:</p>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Manual de Segurança do Pix (Banco Central) - Seção 7: Dados de Auditoria</li>
                  <li>• Resolução BCB nº 1/2020 - Regulamento do Pix</li>
                  <li>• PIX Digital Forensics Handbook (Paulo A., 2024)</li>
                  <li>• Código de Processo Penal - Art. 158-A (Cadeia de Custódia)</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Checklist de Conformidade */}
          <Card id="conformidade" className="scroll-mt-24">
            <CardHeader>
              <CardTitle className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>
                Checklist de Conformidade com a Cadeia de Custódia
              </CardTitle>
              <CardDescription>
                Verificação de conformidade com as 9 etapas padronizadas (Portaria SENASP 82/2014)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Importância da Conformidade</AlertTitle>
                <AlertDescription>
                  A quebra da cadeia de custódia pode resultar na inadmissibilidade da prova (Art. 157 CPP) e comprometer toda a investigação.
                </AlertDescription>
              </Alert>

              <div className="space-y-3">
                <h4 className="font-semibold text-primary">Fase Externa (Local do Crime até Órgão Pericial)</h4>
                <div className="space-y-2 pl-4">
                  <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                    <input type="checkbox" className="mt-1" />
                    <span className="text-sm"><strong>Reconhecimento:</strong> Vestígio identificado como de potencial interesse?</span>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                    <input type="checkbox" className="mt-1" />
                    <span className="text-sm"><strong>Fixação:</strong> Descrição detalhada com fotografias, filmagens ou croqui realizada?</span>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                    <input type="checkbox" className="mt-1" />
                    <span className="text-sm"><strong>Coleta:</strong> Realizada com EPI e materiais específicos?</span>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                    <input type="checkbox" className="mt-1" />
                    <span className="text-sm"><strong>Acondicionamento:</strong> Embalagem individualizada com data, hora e responsável?</span>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                    <input type="checkbox" className="mt-1" />
                    <span className="text-sm"><strong>Lacres:</strong> Numerados individualmente para garantir inviolabilidade?</span>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                    <input type="checkbox" className="mt-1" />
                    <span className="text-sm"><strong>Transporte:</strong> Condições adequadas mantidas (temperatura, embalagem)?</span>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                    <input type="checkbox" className="mt-1" />
                    <span className="text-sm"><strong>Recebimento:</strong> Transferência formal documentada com protocolo?</span>
                  </label>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <h4 className="font-semibold text-primary">Fase Interna (Dentro do Órgão Pericial)</h4>
                <div className="space-y-2 pl-4">
                  <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                    <input type="checkbox" className="mt-1" />
                    <span className="text-sm"><strong>Processamento:</strong> Exame pericial realizado conforme metodologia adequada?</span>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                    <input type="checkbox" className="mt-1" />
                    <span className="text-sm"><strong>Hash SHA-256:</strong> Calculado e registrado para evidências digitais?</span>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                    <input type="checkbox" className="mt-1" />
                    <span className="text-sm"><strong>Armazenamento:</strong> Guarda em condições adequadas com vinculação ao laudo?</span>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                    <input type="checkbox" className="mt-1" />
                    <span className="text-sm"><strong>Registro:</strong> Toda movimentação documentada na ficha de acompanhamento?</span>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                    <input type="checkbox" className="mt-1" />
                    <span className="text-sm"><strong>Descarte:</strong> Autorização judicial obtida quando pertinente?</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Fundamentação */}
          <Card id="fundamentacao" className="scroll-mt-24 border-primary/50 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Fundamentação Teórica
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>
                Este protocolo foi desenvolvido com base em pesquisa empírica com policiais civis de 24 unidades da federação (Wendt, 2024) e fundamentação teórica em:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Análise forense digital e cadeia de custódia (Domingos; Wendt; Barreto, 2026)</li>
                <li>Percepção de risco e culturalização da segurança cibernética (Wendt, 2016)</li>
                <li>Direitos humanos e proteção de dados na investigação digital (LGPD)</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
