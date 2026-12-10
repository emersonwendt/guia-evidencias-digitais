import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Shield, AlertTriangle, Camera, Lock, FileText, MessageSquare, CreditCard, Mail, UserX, ArrowLeft, Download, Instagram, Facebook, Video, Twitter, Coins, MessageCircle, Hash } from "lucide-react";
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
import { Footprints, MessageSquareWarning, Banknote,  KeyRound, Users, Music2, AtSign, Bitcoin, Send, Gamepad2, FileText as FileTextIcone, EyeOff } from "lucide-react";
export default function Vitimas() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <PrintCapa publico="Orientações para vítimas" titulo="Fui vítima de um crime na internet. E agora?" subtitulo="Como preservar as provas digitais antes de procurar a polícia: passo a passo por tipo de crime e por plataforma." qr="/images/qr-vitimas.svg" />
      <SiteHeader />

      {/* Hero */}
      <section data-print="ocultar" className="py-12 bg-gradient-to-br from-destructive/10 via-background to-background">
        <div className="container max-w-4xl">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 text-destructive text-sm font-medium">
              <AlertTriangle className="h-4 w-4" />
              Orientações para Vítimas
            </div>
            <h1 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
              Fui vítima de um crime na Internet. E agora?
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Um guia de bolso para proteger as provas e ajudar na investigação
            </p>
            <div className="flex justify-center pt-4">
              <DownloadPdfButton type="victims" variant="outline" size="lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container max-w-4xl space-y-8">
          {/* Calm Message */}
          <Alert className="border-primary/50 bg-primary/5">
            <Shield className="h-5 w-5 text-primary" />
            <AlertTitle className="text-lg font-semibold">Mantenha a calma. Você não está sozinho(a).</AlertTitle>
            <AlertDescription className="text-base">
              Sabemos que este é um momento difícil e assustador. Mas as suas primeiras ações são <strong>as mais importantes</strong> para que a justiça seja feita. Este guia rápido vai te ajudar a preservar as provas do crime antes mesmo de você ir à delegacia ou registrar online. Você é a peça-chave da investigação.
            </AlertDescription>
          </Alert>

          {/* Índice de situações */}
          <Indice
            titulo="Qual é a sua situação?"
            itens={[
              { id: "passos", rotulo: "Primeiros passos", detalhe: "Pare, registre, proteja", icone: Footprints, urgente: true },
              { id: "ameacas", rotulo: "Ameaças ou ofensas", detalhe: "WhatsApp, Instagram e outros", icone: MessageSquareWarning },
              { id: "golpe", rotulo: "Golpe financeiro", detalhe: "PIX, boleto falso", icone: Banknote },
              { id: "phishing", rotulo: "E-mail falso", detalhe: "Phishing", icone: Mail },
              { id: "whatsapp", rotulo: "WhatsApp", detalhe: "Ofensa e ameaça, passo a passo", icone: MessageCircle },
              { id: "conta-invadida", rotulo: "Conta invadida", detalhe: "Instagram, e-mail etc.", icone: KeyRound },
              { id: "instagram", rotulo: "Instagram", detalhe: "Cyberbullying, perfis falsos", icone: Camera },
              { id: "facebook", rotulo: "Facebook", detalhe: "Difamação, perfis falsos", icone: Users },
              { id: "tiktok", rotulo: "TikTok", detalhe: "Vídeos, duetos, comentários", icone: Music2 },
              { id: "x-twitter", rotulo: "X (Twitter)", detalhe: "Posts e threads de ataque", icone: AtSign },
              { id: "cripto", rotulo: "Criptoativos", detalhe: "Bitcoin, Ethereum etc.", icone: Bitcoin },
              { id: "telegram", rotulo: "Telegram", detalhe: "Golpes, grupos, ameaças", icone: Send },
              { id: "discord", rotulo: "Discord", detalhe: "Servidores, doxxing, grooming", icone: Gamepad2 },
              { id: "boletim", rotulo: "Registrar o Boletim de Ocorrência", detalhe: "Delegacias virtuais", icone: FileTextIcone },
              { id: "remocao", rotulo: "Remover conteúdo ofensivo", detalhe: "Sem ordem judicial", icone: EyeOff },
            ]}
          />

          {/* Share Buttons */}
          <ShareButtons 
            title="Guia de Evidências Digitais - Para Vítimas"
            description="Aprenda como preservar provas digitais de crimes na internet. Um guia prático e acessível baseado em pesquisa acadêmica."
          />

          {/* Golden Rule */}
          <Card className="border-2 border-destructive">
            <CardHeader className="bg-destructive/5">
              <CardTitle className="text-2xl flex items-center gap-2" style={{ fontFamily: 'var(--font-display)' }}>
                <AlertTriangle className="h-6 w-6 text-destructive" />
                A REGRA DE OURO: NÃO APAGUE NADA!
              </CardTitle>
              <CardDescription className="text-base">
                Essa é a instrução mais importante de todas. <strong>Não apague nenhuma mensagem, foto, áudio, e-mail ou perfil</strong>, por mais que o conteúdo seja ofensivo ou que você queira esquecer o que aconteceu. Cada informação é uma prova valiosa.
              </CardDescription>
            </CardHeader>
          </Card>

          {/* 3 Steps */}
          <div className="space-y-6">
            <h2 id="passos" className="scroll-mt-24 text-3xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
              Os 3 passos imediatos: PARE, REGISTRE, PROTEJA
            </h2>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">1</div>
                  PARE a comunicação
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong>Não responda mais</strong> ao criminoso.</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span><strong>Não ameace</strong> ou tente "se vingar".</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Apenas <strong>interrompa o contato</strong>. Isso impede que o criminoso apague provas ou te ataque novamente.</span>
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">2</div>
                  PRINT (Tire Prints da Tela)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p>Registre! "Printar" é o ato de tirar uma foto da sua tela. Essa é a forma mais rápida de registrar o que aconteceu. Mas faça isso do jeito certo:</p>
                <div className="space-y-2 pl-4 border-l-2 border-primary/30">
                  <p className="flex items-start gap-2">
                    <Camera className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Tire prints da tela inteira:</strong> A imagem deve mostrar a <strong>data e a hora</strong> do seu celular ou computador.</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <FileText className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Mostre o contexto:</strong> Não printe apenas a ofensa. Capture a <strong>conversa inteira</strong> e, principalmente, o <strong>nome do perfil e o número</strong> da pessoa.</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <FileText className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Salve o link (URL):</strong> Se o crime ocorreu em uma rede social ou site, <strong>copie e cole o link completo do perfil ou da página</strong> em um bloco de notas.</span>
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">3</div>
                  PROTEJA suas contas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="flex items-start gap-2">
                  <Lock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Troque suas senhas</strong> das contas que foram afetadas (rede social, e-mail, banco).</span>
                </p>
                <p className="flex items-start gap-2">
                  <Lock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Ative a "verificação em duas etapas"</strong> (também chamada de 2FA) em todas as suas contas. Isso cria uma barreira extra de segurança.</span>
                </p>
              </CardContent>
            </Card>
          </div>

          <Separator className="my-8" />

          {/* Specific Crimes */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
              Como salvar provas de crimes específicos
            </h2>

            <Card id="ameacas" className="scroll-mt-24">
              <CardHeader className="bg-accent/30">
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  AMEAÇAS ou OFENSAS (WhatsApp, Instagram etc.)
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-2">
                <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                  <input type="checkbox" className="mt-1" />
                  <span>Tire prints da conversa inteira, mostrando o número ou nome do perfil do agressor.</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                  <input type="checkbox" className="mt-1" />
                  <span>Copie o link (URL) do perfil do agressor.</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                  <input type="checkbox" className="mt-1" />
                  <span>Se possível, use a função "Exportar Conversa" do aplicativo e salve o arquivo de texto.</span>
                </label>
              </CardContent>
            </Card>

            <Card id="golpe" className="scroll-mt-24">
              <CardHeader className="bg-accent/30">
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  GOLPE FINANCEIRO (PIX, Boleto Falso)
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-2">
                <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                  <input type="checkbox" className="mt-1" />
                  <span>Salve o <strong>comprovante completo da transação</strong> em PDF, gerado pelo app do seu banco.</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                  <input type="checkbox" className="mt-1" />
                  <span>Anote a chave PIX, o nome completo do destinatário, o banco e o "ID da Transação".</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                  <input type="checkbox" className="mt-1" />
                  <span>Tire prints da conversa onde o golpe foi aplicado.</span>
                </label>
              </CardContent>
            </Card>

            <Card id="phishing" className="scroll-mt-24">
              <CardHeader className="bg-accent/30">
                <CardTitle className="flex items-center gap-2">
                  <Mail className="h-5 w-5" />
                  E-MAIL FALSO (Phishing)
                </CardTitle>
                <CardDescription className="mt-2">
                  Phishing é uma tentativa de roubar seus dados pessoais (senhas, CPF, cartão) através de e-mails falsos que imitam bancos, empresas ou órgãos do governo.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                {/* Passo 1 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center text-sm font-bold">1</div>
                    NÃO clique em nada
                  </h4>
                  <div className="ml-8 space-y-2">
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span><strong>Não clique em links</strong> contidos no e-mail</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span><strong>Não abra anexos</strong> (arquivos podem conter vírus)</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span><strong>Não responda ao e-mail</strong></span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span><strong>Não informe senhas ou dados pessoais</strong></span>
                    </label>
                    <Alert className="border-destructive/50 bg-destructive/5">
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                      <AlertDescription>
                        Trate o e-mail como perigoso. Qualquer interação pode comprometer seus dados.
                      </AlertDescription>
                    </Alert>
                  </div>
                </div>

                <Separator />

                {/* Passo 2 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</div>
                    Tire prints (capturas de tela)
                  </h4>
                  <div className="ml-8 space-y-2">
                    <p className="text-sm text-muted-foreground mb-3">Capture a tela mostrando:</p>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>O e-mail inteiro aberto</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>O endereço de quem enviou</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>O assunto do e-mail</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>A mensagem completa</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Do anexo (caso o e-mail possua)</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Do site caso faça parte do corpo do e-mail</span>
                    </label>
                    <div className="bg-muted/50 p-3 rounded-lg mt-3">
                      <p className="text-sm font-medium mb-2">💡 Dica: Se possível, tire prints contendo:</p>
                      <ul className="text-sm space-y-1">
                        <li>• Um do topo da mensagem</li>
                        <li>• Um do meio da mensagem</li>
                        <li>• Um do final da mensagem</li>
                      </ul>
                      <p className="text-sm mt-2">Salve as imagens com nomes como: <code className="bg-background px-1 py-0.5 rounded">phishing_print1.jpg</code>, <code className="bg-background px-1 py-0.5 rounded">phishing_print2.jpg</code>, <code className="bg-background px-1 py-0.5 rounded">phishing_print3.jpg</code></p>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Passo 3 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">3</div>
                    Anote as informações principais
                  </h4>
                  <div className="ml-8 space-y-2">
                    <p className="text-sm text-muted-foreground mb-3">Em um bloco de notas ou papel, escreva:</p>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Data que recebeu o e-mail</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Horário aproximado que visualizou o e-mail</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Endereço de quem enviou o e-mail</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Assunto do e-mail</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Seu e-mail (o que recebeu a mensagem)</span>
                    </label>
                    <div className="bg-muted/50 p-3 rounded-lg mt-3">
                      <p className="text-sm font-medium mb-2">📝 Exemplo de anotação:</p>
                      <pre className="text-xs bg-background p-2 rounded overflow-x-auto">{`Recebi o e-mail dia 02/02/2026 às 10h30
Remetente: suporte@site.com
Assunto: Sua conta será bloqueada
Descrição do e-mail: No e-mail informava que minha conta seria
bloqueado caso não entrasse no site ou realizasse o pagamento...;`}</pre>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Passo 4 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">4</div>
                    Copie os links (sem clicar)
                  </h4>
                  <div className="ml-8 space-y-2">
                    <p className="text-sm text-muted-foreground mb-3">Se houver botão ou link no e-mail:</p>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Passe o mouse por cima do link e anote a URL (sem clicar)</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Veja se aparece um endereço estranho</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Copie esse endereço (se souber)</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Se possível, clique com o botão direito no link e selecione "Copiar Link"</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Cole em um bloco de notas dando contexto sobre o site falso</span>
                    </label>
                    <div className="bg-muted/50 p-3 rounded-lg mt-3">
                      <p className="text-sm font-medium mb-1">Exemplo de link suspeito:</p>
                      <code className="text-xs bg-background px-2 py-1 rounded block">https://site-falso-golpe.xyz</code>
                      <p className="text-sm mt-2 text-muted-foreground">Se não souber copiar, apenas registre no bloco de notas: "O e-mail tinha um link para clicar contendo um site para realizar o pagamento"</p>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Passo 5 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">5</div>
                    Se tiver anexo (arquivo)
                  </h4>
                  <div className="ml-8 space-y-2">
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Anote o nome do arquivo</span>
                    </label>
                    <div className="bg-muted/50 p-3 rounded-lg mt-3">
                      <p className="text-sm font-medium mb-1">Exemplo:</p>
                      <code className="text-xs bg-background px-2 py-1 rounded block">fatura_urgente_pix2026.pdf</code>
                    </div>
                    <Alert className="border-destructive/50 bg-destructive/5 mt-3">
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                      <AlertTitle className="text-sm font-semibold">⚠️ Dicas Importantes:</AlertTitle>
                      <AlertDescription className="text-sm">
                        <ul className="space-y-1 mt-2">
                          <li>• <strong>Não abra o arquivo</strong></li>
                          <li>• <strong>Não baixe o arquivo</strong></li>
                          <li>• <strong>Não compartilhe o arquivo</strong></li>
                        </ul>
                      </AlertDescription>
                    </Alert>
                  </div>
                </div>

                <Separator />

                {/* Passo 6 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">6</div>
                    Guarde o e-mail (não apague)
                  </h4>
                  <div className="ml-8 space-y-2">
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span><strong>Não apague o e-mail</strong></span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span><strong>Não marque como spam</strong> antes de realizar suas anotações</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Baixe a Mensagem em formato .eml: Abra o e-mail e clique nos 3 pontos e posteriormente em "Baixar Mensagem"</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Guarde na caixa de entrada ou em uma pasta chamada: "Golpe" ou "Phishing"</span>
                    </label>
                  </div>
                </div>

                <Separator />

                {/* Passo 7 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">7</div>
                    Junte tudo em uma pasta
                  </h4>
                  <div className="ml-8 space-y-2">
                    <p className="text-sm text-muted-foreground mb-3">Crie uma pasta no computador ou celular chamada:</p>
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <code className="text-sm font-bold">Provas-e-mail-golpe</code>
                    </div>
                    <p className="text-sm text-muted-foreground mt-3 mb-2">Dentro dela coloque:</p>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Prints (capturas de tela)</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Arquivo de texto com as anotações</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Descrição do ocorrido com detalhes</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Mensagem original recebida (arquivo .eml)</span>
                    </label>
                  </div>
                </div>

                <Separator />

                {/* Passo 8 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">8</div>
                    Para quem enviar essas provas
                  </h4>
                  <div className="ml-8 space-y-4">
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">🏦 Se for banco:</h5>
                      <p className="text-sm">Entre em contato com o Banco e envie para o atendimento oficial do banco</p>
                    </div>
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">🏢 Se for empresa:</h5>
                      <p className="text-sm">Entre em contato com a Empresa e informe do Setor de TI ou segurança para enviar as informações</p>
                    </div>
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">👤 Se for pessoal:</h5>
                      <p className="text-sm">Registrar boletim de ocorrência online na delegacia do seu Estado</p>
                    </div>
                    <Alert className="border-destructive/50 bg-destructive/5">
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                      <AlertTitle className="text-sm font-semibold">⛔ Nunca faça isso:</AlertTitle>
                      <AlertDescription className="text-sm">
                        <ul className="space-y-1 mt-2">
                          <li>• Não encaminhe o e-mail para amigos</li>
                          <li>• Não responda o golpista</li>
                          <li>• Não tente "investigar sozinho"</li>
                          <li>• Não clique "só para ver"</li>
                        </ul>
                      </AlertDescription>
                    </Alert>
                  </div>
                </div>

                <Separator />

                {/* Sinais de Golpe */}
                <div className="bg-destructive/5 border border-destructive/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                    🚨 Sinais de que é um golpe (phishing)
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3">Golpes costumam ter:</p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Tom de urgência:</strong> "sua conta será bloqueada", "ação imediata necessária"</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Pedem dados:</strong> senha, CPF, cartão, código de segurança</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Dizem ser de:</strong> banco, correio, governo, empresa conhecida</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Erros de português:</strong> gramática ruim, palavras estranhas</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Links estranhos:</strong> URLs suspeitas, domínios desconhecidos</span>
                    </li>
                  </ul>
                </div>

                {/* Checklist Resumido */}
                <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3 flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    ✅ Resumo rápido (checklist)
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3">Se receber um e-mail suspeito:</p>
                  <ol className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">1.</span>
                      <span>Não clicar em nada</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">2.</span>
                      <span>Tire prints do e-mail</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">3.</span>
                      <span>Anotar data, remetente e assunto do e-mail</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">4.</span>
                      <span>Copiar o link (se possível)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">5.</span>
                      <span>Guardar o e-mail</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">6.</span>
                      <span>Anota o nome do anexo (caso exista)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">7.</span>
                      <span>Juntar tudo numa pasta</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">8.</span>
                      <span>Envie para o banco/empresa/polícia</span>
                    </li>
                  </ol>
                </div>

                {/* Crédito */}
                <div className="bg-muted/30 p-3 rounded-lg border border-muted">
                  <p className="text-xs text-muted-foreground text-center">
                    📚 Conteúdo baseado em orientações de <a href="https://www.linkedin.com/in/reinaldo-bispo" target="_blank" rel="noopener noreferrer" className="font-bold hover:text-primary transition-colors underline">Reinaldo Bispo</a>
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card id="whatsapp" className="scroll-mt-24">
              <CardHeader className="bg-accent/30">
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  OFENSA E AMEAÇA PELO WHATSAPP
                </CardTitle>
                <CardDescription className="mt-2">
                  Mensagens ofensivas, ameaças, chantagem, perseguição e assédio pelo WhatsApp são crimes. Veja como preservar as provas corretamente.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                {/* Passo 1 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center text-sm font-bold">1</div>
                    NÃO apague a conversa
                  </h4>
                  <div className="ml-8 space-y-2">
                    <p className="text-sm text-muted-foreground mb-3">Mesmo que a mensagem seja ofensiva ou assustadora:</p>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span><strong>Não apague a conversa</strong></span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span><strong>Não bloqueie a pessoa</strong> antes de guardar as provas</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span><strong>Não responda com ofensa</strong></span>
                    </label>
                    <Alert className="border-primary/50 bg-primary/5">
                      <Shield className="h-4 w-4 text-primary" />
                      <AlertDescription>
                        Guarde tudo primeiro, seja escrito, áudio ou vídeo.
                      </AlertDescription>
                    </Alert>
                  </div>
                </div>

                <Separator />

                {/* Passo 2 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</div>
                    Tire prints (fotos da tela)
                  </h4>
                  <div className="ml-8 space-y-2">
                    <p className="text-sm text-muted-foreground mb-3">Tire capturas de tela (prints) mostrando claramente:</p>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>O nome ou número da pessoa que enviou</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>A foto do perfil (se aparecer)</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Se ao maximizar a foto do perfil não permitir tirar print, tire print do perfil mostrando a foto minimizada juntamente com nome e número</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>A mensagem/áudio/vídeo ofensiva ou ameaça</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>A data e o horário da mensagem</span>
                    </label>
                    <div className="bg-muted/50 p-3 rounded-lg mt-3">
                      <p className="text-sm font-medium mb-2">⚠️ Importante:</p>
                      <ul className="text-sm space-y-1">
                        <li>• Tire print da tela inteira, inclusive do horário do print (não corte só a frase)</li>
                        <li>• Faça mais de um print se a conversa foi longa e organize a sequência</li>
                      </ul>
                      <p className="text-sm mt-2 font-medium">Exemplo de organização:</p>
                      <ul className="text-sm space-y-1 mt-1">
                        <li>• Print 1: parte de cima da conversa (nome/número)</li>
                        <li>• Print 2: mensagem da ameaça</li>
                        <li>• Print 3: data e horário</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Passo 3 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">3</div>
                    Anote as informações importantes
                  </h4>
                  <div className="ml-8 space-y-2">
                    <p className="text-sm text-muted-foreground mb-3">Em um bloco de notas ou papel, escreva:</p>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Data da mensagem</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Horário</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Número da pessoa que enviou</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Nome (se aparecer)</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>O que foi dito (resumo do ocorrido)</span>
                    </label>
                    <div className="bg-muted/50 p-3 rounded-lg mt-3">
                      <p className="text-sm font-medium mb-2">📝 Exemplo de anotação:</p>
                      <pre className="text-xs bg-background p-2 rounded overflow-x-auto">{`Dia 02/02/2026 às 21h30
Número: (11) 99999-0000
Mensagem: "Vou postar sua foto se você não me pagar"`}</pre>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Passo 4 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">4</div>
                    Guarde tudo em uma pasta
                  </h4>
                  <div className="ml-8 space-y-2">
                    <p className="text-sm text-muted-foreground mb-3">Crie uma pasta no celular ou computador chamada:</p>
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <code className="text-sm font-bold">Provas-WhatsApp</code>
                    </div>
                    <p className="text-sm text-muted-foreground mt-3 mb-2">Coloque dentro:</p>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Prints das conversas</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Arquivo de texto com as anotações</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Fotos, áudios e vídeos</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Data e hora do ocorrido</span>
                    </label>
                  </div>
                </div>

                <Separator />

                {/* Passo 5 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">5</div>
                    (Opcional) Grave um vídeo da conversa
                  </h4>
                  <div className="ml-8 space-y-2">
                    <p className="text-sm text-muted-foreground mb-3">Além dos prints, você pode:</p>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Gravar toda a tela rolando a conversa para mostrar que não é montagem</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Grave os áudios e vídeos caso forem enviados</span>
                    </label>
                    <Alert className="border-primary/50 bg-primary/5">
                      <Shield className="h-4 w-4 text-primary" />
                      <AlertDescription>
                        Isso ajuda a provar que a conversa é real.
                      </AlertDescription>
                    </Alert>
                  </div>
                </div>

                <Separator />

                {/* Passo 6 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center text-sm font-bold">6</div>
                    Não encaminhe para outras pessoas
                  </h4>
                  <div className="ml-8 space-y-2">
                    <p className="text-sm text-muted-foreground mb-3">Evite:</p>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Mandar para amigos ou pessoas de confiança</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Postar em redes sociais</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Expor a pessoa publicamente</span>
                    </label>
                    <Alert className="border-destructive/50 bg-destructive/5">
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                      <AlertDescription>
                        Isso pode gerar problemas legais para você.
                      </AlertDescription>
                    </Alert>
                  </div>
                </div>

                <Separator />

                {/* Passo 7 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">7</div>
                    Onde usar essas provas
                  </h4>
                  <div className="ml-8 space-y-4">
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">👮 Delegacia (boletim de ocorrência)</h5>
                      <p className="text-sm">Pode ser:</p>
                      <ul className="text-sm space-y-1 mt-2">
                        <li>• Delegacia física</li>
                        <li>• Delegacia eletrônica do seu estado</li>
                      </ul>
                    </div>
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">⚖️ Advogado</h5>
                      <p className="text-sm">Advogado com conhecimento em Crime Digital/Virtual</p>
                    </div>
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">🏫 Escola ou empresa</h5>
                      <p className="text-sm mb-2">Se for caso de:</p>
                      <ul className="text-sm space-y-1">
                        <li>• Ameaça</li>
                        <li>• Assédio</li>
                        <li>• Perseguição</li>
                        <li>• Bullying</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Importante: não altere as provas */}
                <div className="bg-destructive/5 border border-destructive/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                    ⚠️ Importante: não altere as provas
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3">Nunca:</p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span>Edite os prints</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span>Corte partes importantes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span>Apague mensagens da conversa</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span>Mude datas ou nomes</span>
                    </li>
                  </ul>
                  <Alert className="border-primary/50 bg-primary/5 mt-3">
                    <Shield className="h-4 w-4 text-primary" />
                    <AlertDescription className="text-sm">
                      As provas precisam estar <strong>do jeito que apareceram no WhatsApp</strong>.
                    </AlertDescription>
                  </Alert>
                </div>

                {/* Dicas importantes */}
                <div className="bg-destructive/5 border border-destructive/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                    🚨 Mensagens que podem ser crime
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Ameaça:</strong> "vou te matar", "vou te bater", "vou te pegar"</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Ofensa:</strong> "você é um lixo", "idiota", "vagabunda"</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Perseguição constante:</strong> mensagens com números diferentes com mesmo teor, mensagens constantes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Chantagem</strong></span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Racismo ou preconceito</strong></span>
                    </li>
                  </ul>
                  <p className="text-sm mt-3 text-muted-foreground">Mesmo que venha de alguém conhecido, ainda é uma prova.</p>
                </div>

                {/* Se houver perigo imediato */}
                <Alert className="border-destructive bg-destructive/10">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                  <AlertTitle className="text-base font-bold">🚨 Se houver perigo imediato</AlertTitle>
                  <AlertDescription className="text-sm">
                    <p className="mb-2">Se a mensagem disser algo como:</p>
                    <ul className="space-y-1 mb-3">
                      <li>• "Vou te machucar hoje"</li>
                      <li>• "Sei onde você mora"</li>
                    </ul>
                    <p className="font-semibold mb-2">Procure ajuda imediatamente:</p>
                    <ul className="space-y-1">
                      <li>• Polícia (190 no Brasil)</li>
                      <li>• Pessoa de confiança ou familiares</li>
                      <li>• Não fique sozinho(a), busque ajuda</li>
                    </ul>
                  </AlertDescription>
                </Alert>

                {/* Checklist Resumido */}
                <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3 flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    ✅ CHECKLIST RÁPIDO (de bolso)
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3">Quando receber ofensa ou ameaça no WhatsApp:</p>
                  <ol className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">1.</span>
                      <span>Não apagar a conversa</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">2.</span>
                      <span>Tirar prints mostrando nome/número, mensagem, data e hora</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">3.</span>
                      <span>Anotar data, horário e número</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">4.</span>
                      <span>Anotar ocorrido de forma resumida</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">5.</span>
                      <span>Guardar tudo numa pasta</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">6.</span>
                      <span>Não responder com ofensa</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">7.</span>
                      <span>Levar as provas à polícia/advogado/escola/empresa</span>
                    </li>
                  </ol>
                </div>

                {/* Crédito */}
                <div className="bg-muted/30 p-3 rounded-lg border border-muted">
                  <p className="text-xs text-muted-foreground text-center">
                    📚 Conteúdo baseado em orientações de <a href="https://www.linkedin.com/in/reinaldo-bispo" target="_blank" rel="noopener noreferrer" className="font-bold hover:text-primary transition-colors underline">Reinaldo Bispo</a>
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card id="conta-invadida" className="scroll-mt-24">
              <CardHeader className="bg-accent/30">
                <CardTitle className="flex items-center gap-2">
                  <UserX className="h-5 w-5" />
                  CONTA INVADIDA (Instagram, E-mail etc.)
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-2">
                <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                  <input type="checkbox" className="mt-1" />
                  <span>Tente usar a opção "Esqueci minha senha" para recuperar o acesso. Se conseguir, <strong>troque a senha imediatamente</strong>. Siga as orientações do Prof. Alesandro Barreto em delbarreto.app</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                  <input type="checkbox" className="mt-1" />
                  <span>Tire prints de qualquer atividade suspeita feita pelo invasor (posts, mensagens enviadas).</span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                  <input type="checkbox" className="mt-1" />
                  <span>Avise seus amigos e familiares para que não caiam em golpes vindos da sua conta.</span>
                </label>
              </CardContent>
            </Card>

            <Card id="instagram" className="scroll-mt-24">
              <CardHeader className="bg-accent/30">
                <CardTitle className="flex items-center gap-2">
                  <Instagram className="h-5 w-5" />
                  CRIMES NO INSTAGRAM (Cyberbullying, Perfis Falsos)
                </CardTitle>
                <CardDescription className="mt-2">
                  Cyberbullying, perfis falsos, exposição não autorizada, assédio e difamação no Instagram são crimes. Veja como preservar as provas corretamente.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                {/* Passo 1 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center text-sm font-bold">1</div>
                    NÃO apague nada
                  </h4>
                  <div className="ml-8 space-y-2">
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span><strong>Não apague</strong> posts, comentários ou mensagens</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span><strong>Não bloqueie</strong> a pessoa antes de guardar provas</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span><strong>Não denuncie ao Instagram</strong> antes de preservar evidências (pode resultar em remoção)</span>
                    </label>
                    <Alert className="border-primary/50 bg-primary/5">
                      <Shield className="h-4 w-4 text-primary" />
                      <AlertDescription>
                        Guarde tudo primeiro, depois denuncie.
                      </AlertDescription>
                    </Alert>
                  </div>
                </div>

                <Separator />

                {/* Passo 2 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</div>
                    Tire prints (capturas de tela)
                  </h4>
                  <div className="ml-8 space-y-4">
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">📱 Para posts ofensivos:</h5>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print do post completo</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print mostrando o nome do perfil que publicou</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print da foto de perfil</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print da data e hora da publicação</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print dos comentários ofensivos (se houver)</span>
                      </label>
                    </div>

                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">💬 Para mensagens diretas (Direct):</h5>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print mostrando o nome do perfil</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print da conversa completa</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print da data e hora</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print de cada mensagem ofensiva</span>
                      </label>
                    </div>

                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">🟣 Para Stories:</h5>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print do story antes que desapareça (24h)</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print mostrando o nome do perfil</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print da data e hora</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Se possível, grave a tela do celular mostrando o story</span>
                      </label>
                    </div>

                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">🧑‍🤝‍🧑 Para perfis falsos:</h5>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print do perfil falso completo</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print da bio (descrição)</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print das fotos publicadas</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print dos seguidores (se visível)</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print de qualquer informação que prove que é falso</span>
                      </label>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Passo 3 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">3</div>
                    Salve o link (URL)
                  </h4>
                  <div className="ml-8 space-y-2">
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Copie o link do post ou perfil</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Cole em um bloco de notas</span>
                    </label>
                    <div className="bg-muted/50 p-3 rounded-lg mt-3">
                      <p className="text-sm font-medium mb-2">🔗 Exemplo de link:</p>
                      <code className="text-xs bg-background p-2 rounded block overflow-x-auto">https://www.instagram.com/p/ABC123/</code>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Passo 4 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">4</div>
                    Anote informações importantes
                  </h4>
                  <div className="ml-8 space-y-2">
                    <p className="text-sm text-muted-foreground mb-3">Em um bloco de notas, escreva:</p>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Data e hora que você viu</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Nome do perfil (@usuario)</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Tipo de crime (cyberbullying, perfil falso, etc.)</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Resumo do que aconteceu</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Se conhece a pessoa na vida real</span>
                    </label>
                  </div>
                </div>

                <Separator />

                {/* Passo 5 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">5</div>
                    Guarde tudo em uma pasta
                  </h4>
                  <div className="ml-8 space-y-2">
                    <p className="text-sm text-muted-foreground mb-3">Crie uma pasta no celular ou computador chamada:</p>
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <code className="text-sm font-bold">Provas-Instagram</code>
                    </div>
                    <p className="text-sm text-muted-foreground mt-3 mb-2">Coloque dentro:</p>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Prints das telas</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Arquivo de texto com anotações</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Links salvos</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Vídeos (se gravou a tela)</span>
                    </label>
                  </div>
                </div>

                <Separator />

                {/* Passo 6 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">6</div>
                    Denuncie ao Instagram
                  </h4>
                  <div className="ml-8 space-y-2">
                    <p className="text-sm text-muted-foreground mb-3"><strong>Depois</strong> de guardar todas as provas:</p>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Denuncie o post/perfil/mensagem ao Instagram</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Use a opção "Denunciar" dentro do app</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Selecione o motivo correto (assédio, bullying, perfil falso, etc.)</span>
                    </label>
                    <Alert className="border-primary/50 bg-primary/5">
                      <Shield className="h-4 w-4 text-primary" />
                      <AlertDescription className="text-sm">
                        <strong>Importante:</strong> O Instagram pode demorar dias para responder ou pode não remover o conteúdo. Por isso é essencial guardar as provas antes.
                      </AlertDescription>
                    </Alert>
                  </div>
                </div>

                <Separator />

                {/* Passo 7 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">7</div>
                    Registre Boletim de Ocorrência
                  </h4>
                  <div className="ml-8 space-y-4">
                    <p className="text-sm text-muted-foreground mb-3">Leve as provas para:</p>
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">👮 Delegacia física ou virtual</h5>
                    </div>
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">⚖️ Advogado especializado em crimes digitais</h5>
                    </div>
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">🏫 Escola/empresa (se for caso de bullying escolar/trabalhista)</h5>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Tipos de crimes */}
                <div className="bg-destructive/5 border border-destructive/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                    🚨 Tipos de mensagens/posts que são crime
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Cyberbullying:</strong> "Você é horrível", "Ninguém gosta de você", "Vai morrer sozinho(a)"</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Ameaça:</strong> "Vou te pegar", "Você vai se arrepender", "Vou te machucar"</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Difamação:</strong> Posts mentirosos que prejudicam sua reputação</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Exposição íntima:</strong> Fotos/vídeos íntimos publicados sem consentimento</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Discriminação:</strong> Ofensas por raça, religião, orientação sexual, etc.</span>
                    </li>
                  </ul>
                </div>

                {/* Perfil Falso */}
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3 flex items-center gap-2">
                    <UserX className="h-5 w-5 text-primary" />
                    🧑‍🤝‍🧑 Perfil Falso: Como Identificar e Denunciar
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium mb-2">Sinais de perfil falso:</p>
                      <ul className="text-sm space-y-1">
                        <li>• Usa suas fotos</li>
                        <li>• Usa seu nome ou nome parecido</li>
                        <li>• Finge ser você para enganar outras pessoas</li>
                        <li>• Posta conteúdo se passando por você</li>
                      </ul>
                    </div>
                    <div>
                      <p className="text-sm font-medium mb-2">O que fazer:</p>
                      <ol className="text-sm space-y-1">
                        <li>1. Tire prints de tudo (perfil, posts, bio, seguidores)</li>
                        <li>2. Denuncie ao Instagram como "Perfil falso"</li>
                        <li>3. Registre BO na delegacia</li>
                        <li>4. Avise amigos e familiares</li>
                      </ol>
                    </div>
                  </div>
                </div>

                {/* Se houver perigo imediato */}
                <Alert className="border-destructive bg-destructive/10">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                  <AlertTitle className="text-base font-bold">🚨 Se houver perigo imediato</AlertTitle>
                  <AlertDescription className="text-sm">
                    <p className="mb-2">Se receber ameaças graves tipo:</p>
                    <ul className="space-y-1 mb-3">
                      <li>• "Vou te encontrar hoje"</li>
                      <li>• "Sei onde você mora"</li>
                      <li>• "Vou fazer algo com você"</li>
                    </ul>
                    <p className="font-semibold mb-2">Procure ajuda imediatamente:</p>
                    <ul className="space-y-1">
                      <li>• Polícia (190)</li>
                      <li>• Pessoa de confiança</li>
                      <li>• Não fique sozinho(a)</li>
                    </ul>
                  </AlertDescription>
                </Alert>

                {/* Checklist Resumido */}
                <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3 flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    ✅ CHECKLIST RÁPIDO
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3">Quando sofrer crime no Instagram:</p>
                  <ol className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">1.</span>
                      <span>Não apagar nada</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">2.</span>
                      <span>Tirar prints (post/perfil/mensagem/data/hora)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">3.</span>
                      <span>Salvar links (URLs)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">4.</span>
                      <span>Anotar informações (data, @usuario, resumo)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">5.</span>
                      <span>Guardar tudo numa pasta</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">6.</span>
                      <span>Denunciar ao Instagram</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">7.</span>
                      <span>Registrar BO na delegacia</span>
                    </li>
                  </ol>
                </div>

                {/* Importante: não altere as provas */}
                <div className="bg-destructive/5 border border-destructive/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                    ⚠️ Importante: não altere as provas
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3">Nunca:</p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span>Edite os prints</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span>Corte partes importantes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span>Apague posts/mensagens</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span>Mude informações</span>
                    </li>
                  </ul>
                  <Alert className="border-primary/50 bg-primary/5 mt-3">
                    <Shield className="h-4 w-4 text-primary" />
                    <AlertDescription className="text-sm">
                      As provas precisam estar <strong>exatamente como apareceram no Instagram</strong>.
                    </AlertDescription>
                  </Alert>
                </div>

                {/* Dicas Extras */}
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3">💡 Dicas Extras</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Perfil privado:</strong> Considere deixar seu perfil privado para controlar quem te segue</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Bloqueio:</strong> Bloqueie pessoas que te incomodam (mas só depois de guardar provas)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Denúncia em massa:</strong> Peça para amigos denunciarem também (aumenta chances de remoção)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Backup:</strong> Faça backup das provas em mais de um lugar (celular + computador + nuvem)</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card id="facebook" className="scroll-mt-24">
              <CardHeader className="bg-accent/30">
                <CardTitle className="flex items-center gap-2">
                  <Facebook className="h-5 w-5" />
                  CRIMES NO FACEBOOK (Cyberbullying, Difamação, Perfis Falsos)
                </CardTitle>
                <CardDescription className="mt-2">
                  Cyberbullying, perfis falsos, difamação, assédio, grupos ofensivos e exposição não autorizada no Facebook são crimes. Veja como preservar as provas corretamente.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                {/* Passo 1 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center text-sm font-bold">1</div>
                    NÃO apague nada
                  </h4>
                  <div className="ml-8 space-y-2">
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span><strong>Não apague</strong> posts, comentários ou mensagens</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span><strong>Não bloqueie</strong> a pessoa antes de guardar provas</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span><strong>Não denuncie ao Facebook</strong> antes de preservar evidências</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span><strong>Não saia de grupos ofensivos</strong> antes de documentar</span>
                    </label>
                    <Alert className="border-primary/50 bg-primary/5">
                      <Shield className="h-4 w-4 text-primary" />
                      <AlertDescription>
                        Guarde tudo primeiro, depois denuncie.
                      </AlertDescription>
                    </Alert>
                  </div>
                </div>

                <Separator />

                {/* Passo 2 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</div>
                    Tire prints (capturas de tela)
                  </h4>
                  <div className="ml-8 space-y-4">
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">📝 Para posts ofensivos:</h5>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print do post completo</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print mostrando o nome do perfil que publicou</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print da foto de perfil do autor</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print da data e hora da publicação</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print de todos os comentários ofensivos</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print das reações (curtidas, compartilhamentos)</span>
                      </label>
                    </div>

                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">💬 Para comentários:</h5>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print do comentário ofensivo</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print mostrando quem comentou</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print da data e hora</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print do post original (contexto)</span>
                      </label>
                    </div>

                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">📩 Para mensagens no Messenger:</h5>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print mostrando o nome do perfil</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print da conversa completa (role para cima para pegar tudo)</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print da data e hora de cada mensagem</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print de cada mensagem ofensiva/ameaçadora</span>
                      </label>
                    </div>

                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">👥 Para grupos ofensivos:</h5>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print do nome do grupo</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print da descrição do grupo</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print dos membros (se visível)</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print de todas as publicações ofensivas</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print dos administradores do grupo</span>
                      </label>
                    </div>

                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">🧑‍🤝‍🧑 Para perfis falsos:</h5>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print do perfil falso completo</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print da foto de capa e perfil</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print da seção "Sobre" (informações)</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print dos amigos (se visível)</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print de todas as publicações</span>
                      </label>
                    </div>

                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">🏷️ Para marcações indesejadas:</h5>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print da foto/post onde você foi marcado</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print mostrando quem te marcou</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print da data e hora</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print dos comentários (se houver)</span>
                      </label>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Passo 3 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">3</div>
                    Salve o link (URL)
                  </h4>
                  <div className="ml-8 space-y-2">
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Copie o link do post, perfil ou grupo</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Cole em um bloco de notas</span>
                    </label>
                    <div className="bg-muted/50 p-3 rounded-lg mt-3">
                      <p className="text-sm font-medium mb-2">🔗 Como copiar link:</p>
                      <ul className="text-xs space-y-1">
                        <li>• Posts: clique nos 3 pontinhos → "Copiar link"</li>
                        <li>• Perfis: copie o endereço da barra do navegador</li>
                        <li>• Grupos: copie o endereço da barra do navegador</li>
                      </ul>
                      <code className="text-xs bg-background p-2 rounded block overflow-x-auto mt-2">https://www.facebook.com/usuario</code>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Passo 4 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">4</div>
                    Anote informações importantes
                  </h4>
                  <div className="ml-8 space-y-2">
                    <p className="text-sm text-muted-foreground mb-3">Em um bloco de notas, escreva:</p>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Data e hora que você viu</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Nome do perfil ou grupo</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Link do perfil/post/grupo</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Tipo de crime (cyberbullying, difamação, etc.)</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Resumo detalhado do que aconteceu</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Se conhece a pessoa na vida real</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Testemunhas (quem mais viu)</span>
                    </label>
                  </div>
                </div>

                <Separator />

                {/* Passo 5 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">5</div>
                    Guarde tudo em uma pasta
                  </h4>
                  <div className="ml-8 space-y-2">
                    <p className="text-sm text-muted-foreground mb-3">Crie uma pasta no celular ou computador chamada:</p>
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <code className="text-sm font-bold">Provas-Facebook</code>
                    </div>
                    <p className="text-sm text-muted-foreground mt-3 mb-2">Coloque dentro:</p>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Prints das telas</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Arquivo de texto com anotações</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Links salvos</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Vídeos (se gravou a tela)</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Lista de testemunhas</span>
                    </label>
                  </div>
                </div>

                <Separator />

                {/* Passo 6 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">6</div>
                    Denuncie ao Facebook
                  </h4>
                  <div className="ml-8 space-y-2">
                    <p className="text-sm text-muted-foreground mb-3"><strong>Depois</strong> de guardar todas as provas:</p>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Denuncie o post/perfil/comentário/grupo ao Facebook</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Use a opção "Denunciar" (3 pontinhos)</span>
                    </label>
                    <div className="bg-muted/50 p-3 rounded-lg mt-3">
                      <p className="text-sm font-medium mb-2">Selecione o motivo correto:</p>
                      <ul className="text-xs space-y-1">
                        <li>• "Assédio ou bullying"</li>
                        <li>• "Discurso de ódio"</li>
                        <li>• "Violência ou comportamento perigoso"</li>
                        <li>• "Perfil falso"</li>
                        <li>• "Nudez ou atividade sexual"</li>
                      </ul>
                    </div>
                    <Alert className="border-primary/50 bg-primary/5">
                      <Shield className="h-4 w-4 text-primary" />
                      <AlertDescription className="text-sm">
                        <strong>Importante:</strong> O Facebook pode demorar dias para responder ou pode não remover o conteúdo. Por isso é essencial guardar as provas antes.
                      </AlertDescription>
                    </Alert>
                  </div>
                </div>

                <Separator />

                {/* Passo 7 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">7</div>
                    Registre Boletim de Ocorrência
                  </h4>
                  <div className="ml-8 space-y-4">
                    <p className="text-sm text-muted-foreground mb-3">Leve as provas para:</p>
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">👮 Delegacia física ou virtual</h5>
                    </div>
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">⚖️ Advogado especializado em crimes digitais</h5>
                    </div>
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">🏫 Escola/empresa (se for caso de bullying escolar/trabalhista)</h5>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Tipos de conteúdo que são crime */}
                <div className="bg-destructive/5 border border-destructive/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                    🚨 Tipos de conteúdo que são crime
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Cyberbullying:</strong> "Você é ridículo(a)", "Todo mundo te odeia", "Vai se matar"</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Ameaça:</strong> "Vou te encontrar", "Você vai pagar", "Cuidado quando sair de casa"</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Difamação:</strong> Posts mentirosos sobre você ("Fulano roubou", "Fulana traiu")</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Exposição íntima:</strong> Fotos/vídeos íntimos publicados sem consentimento</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Discriminação:</strong> Ofensas por raça, religião, orientação sexual, deficiência</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Calúnia:</strong> Acusações falsas de crime ("Fulano é traficante")</span>
                    </li>
                  </ul>
                </div>

                {/* Perfil Falso */}
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3 flex items-center gap-2">
                    <UserX className="h-5 w-5 text-primary" />
                    🧑‍🤝‍🧑 Perfil Falso: Como Identificar e Denunciar
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium mb-2">Sinais de perfil falso:</p>
                      <ul className="text-sm space-y-1">
                        <li>• Usa suas fotos</li>
                        <li>• Usa seu nome ou nome parecido</li>
                        <li>• Finge ser você para enganar outras pessoas</li>
                        <li>• Posta conteúdo se passando por você</li>
                        <li>• Envia mensagens em seu nome</li>
                      </ul>
                    </div>
                    <div>
                      <p className="text-sm font-medium mb-2">O que fazer:</p>
                      <ol className="text-sm space-y-1">
                        <li>1. Tire prints de tudo (perfil, posts, amigos, sobre)</li>
                        <li>2. Denuncie ao Facebook como "Perfil falso"</li>
                        <li>3. Use "Este perfil está fingindo ser eu ou outra pessoa"</li>
                        <li>4. Registre BO na delegacia</li>
                        <li>5. Avise amigos e familiares</li>
                      </ol>
                    </div>
                  </div>
                </div>

                {/* Grupos Ofensivos */}
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3">👥 Grupos Ofensivos</h4>
                  <p className="text-sm text-muted-foreground mb-3">Se criaram grupo para te atacar:</p>
                  <ol className="text-sm space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="font-bold">1.</span>
                      <span>Entre no grupo (se conseguir)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">2.</span>
                      <span>Tire prints de tudo (nome, descrição, membros, posts)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">3.</span>
                      <span>Anote os nomes dos administradores</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">4.</span>
                      <span>Saia do grupo só depois de documentar tudo</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">5.</span>
                      <span>Denuncie o grupo ao Facebook</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">6.</span>
                      <span>Registre BO com todas as provas</span>
                    </li>
                  </ol>
                </div>

                {/* Messenger */}
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3">📩 Messenger: Conversas Privadas</h4>
                  <p className="text-sm text-muted-foreground mb-3">Para mensagens ofensivas/ameaçadoras:</p>
                  <ul className="text-sm space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span>Não apague a conversa</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span>Tire print de TODA a conversa (role para cima)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span>Print mostrando data e hora</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span>Print do perfil da pessoa</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span>Não bloqueie antes de guardar provas</span>
                    </li>
                  </ul>
                  <div className="bg-primary/5 p-3 rounded-lg mt-3">
                    <p className="text-sm font-medium mb-2">💾 Como baixar suas conversas:</p>
                    <ol className="text-xs space-y-1">
                      <li>1. Configurações → Suas informações no Facebook</li>
                      <li>2. Baixar suas informações</li>
                      <li>3. Selecione "Mensagens"</li>
                      <li>4. Escolha formato JSON ou HTML</li>
                      <li>5. Clique em "Criar arquivo"</li>
                    </ol>
                  </div>
                </div>

                {/* Se houver perigo imediato */}
                <Alert className="border-destructive bg-destructive/10">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                  <AlertTitle className="text-base font-bold">🚨 Se houver perigo imediato</AlertTitle>
                  <AlertDescription className="text-sm">
                    <p className="mb-2">Se receber ameaças graves tipo:</p>
                    <ul className="space-y-1 mb-3">
                      <li>• "Vou te encontrar hoje"</li>
                      <li>• "Sei onde você mora"</li>
                      <li>• "Vou fazer algo com você agora"</li>
                    </ul>
                    <p className="font-semibold mb-2">Procure ajuda imediatamente:</p>
                    <ul className="space-y-1">
                      <li>• Polícia (190)</li>
                      <li>• Pessoa de confiança</li>
                      <li>• Não fique sozinho(a)</li>
                      <li>• Considere medida protetiva</li>
                    </ul>
                  </AlertDescription>
                </Alert>

                {/* Checklist Resumido */}
                <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3 flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    ✅ CHECKLIST RÁPIDO
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3">Quando sofrer crime no Facebook:</p>
                  <ol className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">1.</span>
                      <span>Não apagar nada</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">2.</span>
                      <span>Tirar prints (post/comentário/mensagem/perfil/data/hora)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">3.</span>
                      <span>Salvar links (URLs)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">4.</span>
                      <span>Anotar informações (data, nome, resumo, testemunhas)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">5.</span>
                      <span>Guardar tudo numa pasta</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">6.</span>
                      <span>Denunciar ao Facebook</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">7.</span>
                      <span>Registrar BO na delegacia</span>
                    </li>
                  </ol>
                </div>

                {/* Importante: não altere as provas */}
                <div className="bg-destructive/5 border border-destructive/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                    ⚠️ Importante: não altere as provas
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3">Nunca:</p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span>Edite os prints</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span>Corte partes importantes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span>Apague posts/mensagens/comentários</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span>Saia de grupos antes de documentar</span>
                    </li>
                  </ul>
                  <Alert className="border-primary/50 bg-primary/5 mt-3">
                    <Shield className="h-4 w-4 text-primary" />
                    <AlertDescription className="text-sm">
                      As provas precisam estar <strong>exatamente como apareceram no Facebook</strong>.
                    </AlertDescription>
                  </Alert>
                </div>

                {/* Dicas Extras */}
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3">💡 Dicas Extras</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Privacidade:</strong> Configure quem pode ver seus posts (amigos, público, personalizado)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Marcações:</strong> Configure para aprovar marcações antes de aparecer no seu perfil</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Bloqueio:</strong> Bloqueie pessoas que te incomodam (mas só depois de guardar provas)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Denúncia coletiva:</strong> Peça para amigos denunciarem também (aumenta chances de remoção)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Backup:</strong> Faça backup das provas em mais de um lugar (celular + computador + nuvem)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Testemunhas:</strong> Se amigos viram, peça para tirarem prints também</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* TikTok Section */}
            <Card id="tiktok" className="scroll-mt-24">
              <CardHeader className="bg-accent/30">
                <CardTitle className="flex items-center gap-2">
                  <Video className="h-5 w-5" />
                  CRIMES NO TIKTOK (Vídeos Ofensivos, Duetos, Comentários)
                </CardTitle>
                <CardDescription className="mt-2">
                  Cyberbullying, vídeos ofensivos, duetos/stitches não autorizados, comentários, mensagens e perfis falsos no TikTok são crimes. Veja como preservar as provas corretamente.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                {/* Passo 1 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center text-sm font-bold">1</div>
                    NÃO apague nada
                  </h4>
                  <div className="ml-8 space-y-2">
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span><strong>Não apague</strong> vídeos, comentários ou mensagens</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span><strong>Não bloqueie</strong> a pessoa antes de guardar provas</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span><strong>Não denuncie ao TikTok</strong> antes de preservar evidências</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span><strong>Não delete duetos/stitches</strong> ofensivos antes de documentar</span>
                    </label>
                    <Alert className="border-primary/50 bg-primary/5">
                      <Shield className="h-4 w-4 text-primary" />
                      <AlertDescription>
                        Guarde tudo primeiro, depois denuncie.
                      </AlertDescription>
                    </Alert>
                  </div>
                </div>

                <Separator />

                {/* Passo 2 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</div>
                    Grave a tela (screen recording)
                  </h4>
                  <div className="ml-8 space-y-4">
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">🎥 Para vídeos ofensivos:</h5>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Grave a tela mostrando o vídeo completo</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Mostre o @ do perfil que publicou</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Mostre a data de publicação</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Mostre os comentários ofensivos</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Mostre as curtidas e compartilhamentos</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Grave também o áudio (importante no TikTok)</span>
                      </label>
                    </div>

                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">🤝 Para duetos/stitches:</h5>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Grave o dueto/stitch completo</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Mostre seu vídeo original</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Mostre o @ de quem fez o dueto/stitch</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Mostre a data</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Grave os comentários</span>
                      </label>
                    </div>

                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">💬 Para comentários:</h5>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Tire print ou grave a tela</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Mostre o comentário ofensivo</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Mostre quem comentou (@)</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Mostre a data</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Mostre o vídeo original (contexto)</span>
                      </label>
                    </div>

                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">📩 Para mensagens (DM):</h5>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Grave a tela da conversa completa</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Mostre o @ da pessoa</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Mostre todas as mensagens ofensivas</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Mostre a data e hora</span>
                      </label>
                    </div>

                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">🧑‍🤝‍🧑 Para perfis falsos:</h5>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Grave o perfil falso completo</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Mostre a bio</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Mostre os vídeos publicados</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Mostre os seguidores (se visível)</span>
                      </label>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Passo 3 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">3</div>
                    Salve o link do vídeo/perfil
                  </h4>
                  <div className="ml-8 space-y-2">
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Toque nos 3 pontinhos do vídeo</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Selecione "Copiar link"</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Cole em um bloco de notas</span>
                    </label>
                    <div className="bg-muted/50 p-3 rounded-lg mt-3">
                      <code className="text-xs bg-background p-2 rounded block overflow-x-auto">https://www.tiktok.com/@usuario/video/123456</code>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Passo 4 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">4</div>
                    Anote informações importantes
                  </h4>
                  <div className="ml-8 space-y-2">
                    <p className="text-sm text-muted-foreground mb-3">Em um bloco de notas, escreva:</p>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Data e hora que você viu</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>@ do perfil</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Link do vídeo/perfil</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Tipo de crime</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Resumo do que aconteceu</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Se conhece a pessoa</span>
                    </label>
                  </div>
                </div>

                <Separator />

                {/* Passo 5 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">5</div>
                    Guarde tudo em uma pasta
                  </h4>
                  <div className="ml-8 space-y-2">
                    <p className="text-sm text-muted-foreground mb-3">Crie uma pasta no celular ou computador chamada:</p>
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <code className="text-sm font-bold">Provas-TikTok</code>
                    </div>
                    <p className="text-sm text-muted-foreground mt-3 mb-2">Coloque dentro:</p>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Vídeos gravados da tela</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Prints</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Arquivo de texto com anotações</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Links salvos</span>
                    </label>
                  </div>
                </div>

                <Separator />

                {/* Passo 6 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">6</div>
                    Denuncie ao TikTok
                  </h4>
                  <div className="ml-8 space-y-2">
                    <p className="text-sm text-muted-foreground mb-3"><strong>Depois</strong> de guardar todas as provas:</p>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Toque nos 3 pontinhos</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Selecione "Denunciar"</span>
                    </label>
                    <div className="bg-muted/50 p-3 rounded-lg mt-3">
                      <p className="text-sm font-medium mb-2">Escolha o motivo:</p>
                      <ul className="text-xs space-y-1">
                        <li>• "Bullying ou assédio"</li>
                        <li>• "Discurso de ódio"</li>
                        <li>• "Conteúdo violento"</li>
                        <li>• "Conta falsa"</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Passo 7 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">7</div>
                    Registre Boletim de Ocorrência
                  </h4>
                  <div className="ml-8 space-y-4">
                    <p className="text-sm text-muted-foreground mb-3">Leve as provas para:</p>
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">👮 Delegacia física ou virtual</h5>
                    </div>
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">⚖️ Advogado especializado em crimes digitais</h5>
                    </div>
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">🏫 Escola/empresa (se for caso de bullying escolar/trabalhista)</h5>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Tipos de conteúdo que são crime */}
                <div className="bg-destructive/5 border border-destructive/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                    🚨 Tipos de conteúdo que são crime
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Cyberbullying:</strong> Vídeos te ridicularizando, humilhando</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Ameaça:</strong> "Vou te pegar", "Você vai se arrepender"</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Difamação:</strong> Vídeos com mentiras sobre você</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Exposição íntima:</strong> Vídeos íntimos sem consentimento</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Discriminação:</strong> Ofensas por raça, religião, orientação sexual</span>
                    </li>
                  </ul>
                </div>

                {/* Duetos e Stitches */}
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3">🤝 Duetos e Stitches Ofensivos</h4>
                  <p className="text-sm text-muted-foreground mb-3">Se alguém fez dueto/stitch do seu vídeo para te atacar:</p>
                  <ol className="text-sm space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="font-bold">1.</span>
                      <span>Grave o dueto/stitch completo</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">2.</span>
                      <span>Salve o link</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">3.</span>
                      <span>Mostre seu vídeo original</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">4.</span>
                      <span>Denuncie ao TikTok</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">5.</span>
                      <span>Registre BO</span>
                    </li>
                  </ol>
                </div>

                {/* Checklist Resumido */}
                <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3 flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    ✅ CHECKLIST RÁPIDO
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3">Quando sofrer crime no TikTok:</p>
                  <ol className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">1.</span>
                      <span>Não apagar nada</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">2.</span>
                      <span>Gravar tela (vídeo/comentário/mensagem/@/data)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">3.</span>
                      <span>Salvar links</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">4.</span>
                      <span>Anotar informações</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">5.</span>
                      <span>Guardar tudo numa pasta</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">6.</span>
                      <span>Denunciar ao TikTok</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">7.</span>
                      <span>Registrar BO</span>
                    </li>
                  </ol>
                </div>

                {/* Dicas Extras */}
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3">💡 Dicas Extras</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Conta privada:</strong> Considere deixar sua conta privada</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Filtro de comentários:</strong> Ative filtro de palavras ofensivas</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Duetos/Stitches:</strong> Desative se não quiser que usem seus vídeos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Mensagens:</strong> Configure quem pode te enviar mensagens</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Backup:</strong> Faça backup das provas em mais de um lugar</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* X (Twitter) Section */}
            <Card id="x-twitter" className="scroll-mt-24">
              <CardHeader className="bg-accent/30">
                <CardTitle className="flex items-center gap-2">
                  <Twitter className="h-5 w-5" />
                  CRIMES NO X (TWITTER) (Tweets Difamatórios, Threads de Ataques)
                </CardTitle>
                <CardDescription className="mt-2">
                  Cyberbullying, tweets difamatórios, threads de ataques, comentários ofensivos, mensagens diretas e perfis falsos no X (antigo Twitter) são crimes. Veja como preservar as provas corretamente.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                {/* Passo 1 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center text-sm font-bold">1</div>
                    NÃO apague nada
                  </h4>
                  <div className="ml-8 space-y-2">
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span><strong>Não apague</strong> tweets, replies ou mensagens</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span><strong>Não bloqueie</strong> a pessoa antes de guardar provas</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span><strong>Não denuncie ao X</strong> antes de preservar evidências</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span><strong>Não delete retweets</strong> antes de documentar</span>
                    </label>
                    <Alert className="border-primary/50 bg-primary/5">
                      <Shield className="h-4 w-4 text-primary" />
                      <AlertDescription>
                        Guarde tudo primeiro, depois denuncie.
                      </AlertDescription>
                    </Alert>
                  </div>
                </div>

                <Separator />

                {/* Passo 2 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</div>
                    Tire prints (capturas de tela)
                  </h4>
                  <div className="ml-8 space-y-4">
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">📝 Para tweets ofensivos:</h5>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print do tweet completo</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print mostrando o @ do perfil</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print da foto de perfil</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print da data e hora</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print das respostas ofensivas</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print dos retweets e curtidas</span>
                      </label>
                    </div>

                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">🧵 Para threads (sequência de tweets):</h5>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print de TODOS os tweets da thread</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Mostre a conexão entre eles</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Mostre @ do autor</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Mostre data e hora de cada tweet</span>
                      </label>
                    </div>

                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">💬 Para replies (respostas):</h5>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print do reply ofensivo</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print mostrando quem respondeu</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print da data e hora</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print do tweet original (contexto)</span>
                      </label>
                    </div>

                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">📩 Para mensagens diretas (DM):</h5>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print da conversa completa</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print mostrando o @ da pessoa</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print de cada mensagem ofensiva</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print da data e hora</span>
                      </label>
                    </div>

                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">🧑‍🤝‍🧑 Para perfis falsos:</h5>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print do perfil falso completo</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print da bio</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print dos tweets publicados</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print dos seguidores (se visível)</span>
                      </label>
                    </div>

                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">🔁 Para retweets com comentários:</h5>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print do RT com comentário ofensivo</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print mostrando quem retweetou</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print do tweet original</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                        <input type="checkbox" className="mt-1" />
                        <span>Print da data e hora</span>
                      </label>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Passo 3 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">3</div>
                    Salve o link do tweet/perfil
                  </h4>
                  <div className="ml-8 space-y-2">
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Clique nos 3 pontinhos do tweet</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Selecione "Copiar link do post"</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Cole em um bloco de notas</span>
                    </label>
                    <div className="bg-muted/50 p-3 rounded-lg mt-3">
                      <code className="text-xs bg-background p-2 rounded block overflow-x-auto">https://x.com/usuario/status/123456</code>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Passo 4 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">4</div>
                    Anote informações importantes
                  </h4>
                  <div className="ml-8 space-y-2">
                    <p className="text-sm text-muted-foreground mb-3">Em um bloco de notas, escreva:</p>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Data e hora que você viu</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>@ do perfil</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Link do tweet/perfil</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Tipo de crime</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Resumo do que aconteceu</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Se conhece a pessoa</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Testemunhas</span>
                    </label>
                  </div>
                </div>

                <Separator />

                {/* Passo 5 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">5</div>
                    Guarde tudo em uma pasta
                  </h4>
                  <div className="ml-8 space-y-2">
                    <p className="text-sm text-muted-foreground mb-3">Crie uma pasta no celular ou computador chamada:</p>
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <code className="text-sm font-bold">Provas-X-Twitter</code>
                    </div>
                    <p className="text-sm text-muted-foreground mt-3 mb-2">Coloque dentro:</p>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Prints das telas</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Arquivo de texto com anotações</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Links salvos</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Vídeos (se gravou a tela)</span>
                    </label>
                  </div>
                </div>

                <Separator />

                {/* Passo 6 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">6</div>
                    Denuncie ao X
                  </h4>
                  <div className="ml-8 space-y-2">
                    <p className="text-sm text-muted-foreground mb-3"><strong>Depois</strong> de guardar todas as provas:</p>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Clique nos 3 pontinhos</span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer hover:bg-accent/10 p-2 rounded transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span>Selecione "Denunciar post"</span>
                    </label>
                    <div className="bg-muted/50 p-3 rounded-lg mt-3">
                      <p className="text-sm font-medium mb-2">Escolha o motivo:</p>
                      <ul className="text-xs space-y-1">
                        <li>• "Assédio"</li>
                        <li>• "Discurso de ódio"</li>
                        <li>• "Ameaça de violência"</li>
                        <li>• "Informação privada"</li>
                        <li>• "Conta falsa"</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Passo 7 */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-base flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">7</div>
                    Registre Boletim de Ocorrência
                  </h4>
                  <div className="ml-8 space-y-4">
                    <p className="text-sm text-muted-foreground mb-3">Leve as provas para:</p>
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">👮 Delegacia física ou virtual</h5>
                    </div>
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">⚖️ Advogado especializado em crimes digitais</h5>
                    </div>
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h5 className="font-semibold text-sm mb-2">🏫 Escola/empresa (se for caso de bullying escolar/trabalhista)</h5>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Tipos de conteúdo que são crime */}
                <div className="bg-destructive/5 border border-destructive/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                    🚨 Tipos de conteúdo que são crime
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Cyberbullying:</strong> Tweets te ridicularizando, humilhando</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Ameaça:</strong> "Vou te encontrar", "Você vai pagar"</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Difamação:</strong> Tweets mentirosos sobre você</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Calúnia:</strong> Acusações falsas de crime</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Discriminação:</strong> Ofensas por raça, religião, orientação sexual</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span><strong>Doxing:</strong> Divulgação de dados pessoais (endereço, telefone)</span>
                    </li>
                  </ul>
                </div>

                {/* Threads de Ataques */}
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3">🧵 Threads de Ataques</h4>
                  <p className="text-sm text-muted-foreground mb-3">Se criaram thread (sequência de tweets) para te atacar:</p>
                  <ol className="text-sm space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="font-bold">1.</span>
                      <span>Tire print de TODOS os tweets</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">2.</span>
                      <span>Numere os prints na ordem</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">3.</span>
                      <span>Salve o link do primeiro tweet</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">4.</span>
                      <span>Anote quantos tweets tem a thread</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">5.</span>
                      <span>Denuncie cada tweet separadamente</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">6.</span>
                      <span>Registre BO com todos os prints</span>
                    </li>
                  </ol>
                </div>

                {/* Retweets com Comentários */}
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3">🔁 Retweets com Comentários Ofensivos</h4>
                  <p className="text-sm text-muted-foreground mb-3">Se alguém retweetou algo seu com comentário ofensivo:</p>
                  <ol className="text-sm space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="font-bold">1.</span>
                      <span>Print do RT com comentário</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">2.</span>
                      <span>Print do seu tweet original</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">3.</span>
                      <span>Salve o link do RT</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">4.</span>
                      <span>Denuncie ao X</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold">5.</span>
                      <span>Registre BO</span>
                    </li>
                  </ol>
                </div>

                {/* Checklist Resumido */}
                <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3 flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    ✅ CHECKLIST RÁPIDO
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3">Quando sofrer crime no X (Twitter):</p>
                  <ol className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">1.</span>
                      <span>Não apagar nada</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">2.</span>
                      <span>Tirar prints (tweet/reply/DM/@/data/hora)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">3.</span>
                      <span>Salvar links</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">4.</span>
                      <span>Anotar informações</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">5.</span>
                      <span>Guardar tudo numa pasta</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">6.</span>
                      <span>Denunciar ao X</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">7.</span>
                      <span>Registrar BO</span>
                    </li>
                  </ol>
                </div>

                {/* Dicas Extras */}
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-semibold text-base mb-3">💡 Dicas Extras</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Conta protegida:</strong> Considere proteger seus tweets</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Filtro de qualidade:</strong> Ative para ocultar replies ofensivos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Palavras silenciadas:</strong> Silencie palavras/frases ofensivas</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Mensagens:</strong> Configure quem pode te enviar DMs</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Menções:</strong> Configure quem pode te mencionar</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Backup:</strong> Faça backup das provas em mais de um lugar</span>
                    </li>
                  </ul>
                </div>

                {/* Importante para ambas */}
                <Alert className="border-destructive bg-destructive/10">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                  <AlertTitle className="text-base font-bold">🚨 Se houver perigo imediato</AlertTitle>
                  <AlertDescription className="text-sm">
                    <p className="mb-2">Se receber ameaças graves, procure ajuda imediatamente:</p>
                    <ul className="space-y-1">
                      <li>• Polícia (190)</li>
                      <li>• Pessoa de confiança</li>
                      <li>• Não fique sozinho(a)</li>
                      <li>• Considere medida protetiva</li>
                    </ul>
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </div>

          {/* Cryptocurrency Section */}
          <div className="space-y-6">
            <h2 id="cripto" className="scroll-mt-24 text-3xl font-bold flex items-center gap-3" style={{ fontFamily: 'var(--font-display)' }}>
              <Coins className="h-8 w-8 text-primary" />
              Crimes com Criptoativos (Bitcoin, Ethereum, etc.)
            </h2>
            
            <Card className="border-2">
              <CardHeader className="bg-muted/50">
                <CardTitle className="flex items-center gap-2">
                  <Coins className="h-5 w-5" />
                  Guia de Preservação de Evidências em Blockchain
                </CardTitle>
                <CardDescription>
                  Orientações para vítimas de golpes, fraudes, ransomware e outros crimes envolvendo criptomoedas
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 pt-6">
                {/* Introdução */}
                <div>
                  <h3 className="font-bold text-lg mb-3">Por que preservar evidências de criptomoedas?</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Transações em <GlossaryTerm term="blockchain">blockchain</GlossaryTerm> são <strong>públicas e imutáveis</strong>, mas precisam ser documentadas corretamente. 
                    Endereços de <GlossaryTerm term="carteira digital">carteiras</GlossaryTerm>, <GlossaryTerm term="hash">hashes</GlossaryTerm> de transações (<GlossaryTerm term="TxID">TxID</GlossaryTerm>) e redes utilizadas são fundamentais para rastrear o caminho do dinheiro.
                  </p>
                  <Alert className="bg-amber-50 dark:bg-amber-950 border-amber-200 dark:border-amber-800">
                    <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                    <AlertDescription className="text-sm text-amber-800 dark:text-amber-200">
                      <strong>ATENÇÃO:</strong> Transações em <GlossaryTerm term="blockchain">blockchain</GlossaryTerm> são <strong>irreversíveis</strong>. Não há como cancelar ou estornar. 
                      A preservação correta das evidências é essencial para a investigação.
                    </AlertDescription>
                  </Alert>
                </div>

                <Separator />

                {/* Guia Passo a Passo */}
                <div>
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    Passo a Passo para Preservar Evidências
                  </h3>
                  
                  <div className="space-y-4">
                    {/* Passo 1 */}
                    <div className="border-l-4 border-primary pl-4">
                      <h4 className="font-bold text-base mb-2">1º Passo: NÃO FAÇA NOVAS TRANSAÇÕES</h4>
                      <ul className="text-sm space-y-1.5 text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <span className="text-destructive font-bold mt-0.5">✖</span>
                          <span>Não tente recuperar fundos fazendo novas transações</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-destructive font-bold mt-0.5">✖</span>
                          <span>Não envie mais criptomoedas para o golpista</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-destructive font-bold mt-0.5">✖</span>
                          <span>Cada nova transação pode comprometer a investigação</span>
                        </li>
                      </ul>
                    </div>

                    {/* Passo 2 */}
                    <div className="border-l-4 border-primary pl-4">
                      <h4 className="font-bold text-base mb-2">2º Passo: Capture Endereços das Carteiras</h4>
                      <ul className="text-sm space-y-1.5 text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span><strong>Endereço da sua carteira</strong> (origem dos fundos)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span><strong>Endereço da carteira do criminoso</strong> (destino)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span><strong>Endereços intermediários</strong> (se houver)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span>Tire <GlossaryTerm term="screenshot">screenshots</GlossaryTerm> mostrando os endereços completos</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span>Copie e cole os endereços em arquivo de texto</span>
                        </li>
                      </ul>
                      <div className="mt-3 p-3 bg-muted rounded-md">
                        <p className="text-xs font-mono break-all">
                          <strong>Exemplo Bitcoin:</strong> 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa<br/>
                          <strong>Exemplo Ethereum:</strong> 0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb
                        </p>
                      </div>
                    </div>

                    {/* Passo 3 */}
                    <div className="border-l-4 border-primary pl-4">
                      <h4 className="font-bold text-base mb-2">3º Passo: Documente o <GlossaryTerm term="hash">Hash</GlossaryTerm> da Transação (<GlossaryTerm term="TxID">TxID</GlossaryTerm>)</h4>
                      <ul className="text-sm space-y-1.5 text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span>Localize o <strong>Transaction ID (<GlossaryTerm term="TxID">TxID</GlossaryTerm>/<GlossaryTerm term="hash">Hash</GlossaryTerm>)</strong> da transação</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span>Copie o <GlossaryTerm term="hash">hash</GlossaryTerm> completo (sequência alfanumérica longa)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span>Tire <GlossaryTerm term="screenshot">screenshot</GlossaryTerm> da transação no explorador de <GlossaryTerm term="blockchain">blockchain</GlossaryTerm></span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span>Anote <strong>data e hora</strong> da transação</span>
                        </li>
                      </ul>
                      <div className="mt-3 p-3 bg-muted rounded-md">
                        <p className="text-xs font-mono break-all">
                          <strong>Exemplo TxID:</strong> 3a7d8f2e9c1b4a6d5e8f7c9b2a1d3e5f6a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d
                        </p>
                      </div>
                    </div>

                    {/* Passo 4 */}
                    <div className="border-l-4 border-primary pl-4">
                      <h4 className="font-bold text-base mb-2">4º Passo: Identifique a <GlossaryTerm term="rede blockchain">Rede Blockchain</GlossaryTerm></h4>
                      <ul className="text-sm space-y-1.5 text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span><strong>Bitcoin (BTC)</strong></span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span><strong>Ethereum (ETH)</strong></span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span><strong>Binance Smart Chain (BSC)</strong></span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span><strong>Tron (TRX)</strong></span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span><strong>Outras redes</strong> (Polygon, Solana, etc.)</span>
                        </li>
                        <li className="flex items-start gap-2 mt-3">
                          <span className="text-primary font-bold mt-0.5">✓</span>
                          <span>Anote a rede específica utilizada na transação</span>
                        </li>
                      </ul>
                    </div>

                    {/* Passo 5 */}
                    <div className="border-l-4 border-primary pl-4">
                      <h4 className="font-bold text-base mb-2">5º Passo: Capture Evidências do Explorador de <GlossaryTerm term="blockchain">Blockchain</GlossaryTerm></h4>
                      <ul className="text-sm space-y-1.5 text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span>Acesse explorador público correspondente à rede:</span>
                        </li>
                      </ul>
                      <div className="mt-2 ml-6 space-y-1 text-xs">
                        <p>• <strong><GlossaryTerm term="Bitcoin">Bitcoin</GlossaryTerm>:</strong> blockchain.com, blockchair.com</p>
                        <p>• <strong>Ethereum:</strong> etherscan.io</p>
                        <p>• <strong>Binance Smart Chain:</strong> bscscan.com</p>
                        <p>• <strong>Tron:</strong> tronscan.org</p>
                        <p>• <strong>Polygon:</strong> polygonscan.com</p>
                      </div>
                      <ul className="text-sm space-y-1.5 text-muted-foreground mt-3">
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span>Cole o <GlossaryTerm term="TxID">TxID</GlossaryTerm> no explorador</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span>Tire <GlossaryTerm term="screenshot">screenshot</GlossaryTerm> da <strong>página completa</strong> da transação</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span>Salve a <strong>URL da transação</strong> no explorador</span>
                        </li>
                      </ul>
                    </div>

                    {/* Passo 6 */}
                    <div className="border-l-4 border-primary pl-4">
                      <h4 className="font-bold text-base mb-2">6º Passo: Documente Toda a Comunicação</h4>
                      <ul className="text-sm space-y-1.5 text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span>Conversas com o golpista (WhatsApp, Telegram, e-mail)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span>Anúncios ou sites onde conheceu o golpista</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span>Promessas de retorno/investimento</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span>Comprovantes de pagamento em moeda fiduciária (se houver)</span>
                        </li>
                      </ul>
                    </div>

                    {/* Passo 7 */}
                    <div className="border-l-4 border-primary pl-4">
                      <h4 className="font-bold text-base mb-2">7º Passo: Organize e Preserve</h4>
                      <ul className="text-sm space-y-1.5 text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span>Crie pasta específica com todas as evidências</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span>Nomeie arquivos de forma clara (ex: "transacao_bitcoin_txid_2026-02-05.png")</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span>Não edite ou modifique as capturas de tela</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">•</span>
                          <span>Mantenha backup em local seguro</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Informações Técnicas */}
                <div>
                  <h3 className="font-bold text-lg mb-3">Informações Técnicas Essenciais</h3>
                  
                  <div className="space-y-4">
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <h4 className="font-bold text-sm mb-2">O que é Endereço de Carteira?</h4>
                      <p className="text-sm text-muted-foreground">
                        Identificador único alfanumérico (como um número de conta bancária) que permite receber e enviar criptomoedas. 
                        Cada rede blockchain tem formato próprio de endereço.
                      </p>
                    </div>

                    <div className="p-4 bg-muted/50 rounded-lg">
                      <h4 className="font-bold text-sm mb-2">O que é Hash/TxID?</h4>
                      <p className="text-sm text-muted-foreground">
                        Identificador único de cada transação na blockchain. Sequência alfanumérica longa (geralmente 64 caracteres) 
                        que permite rastrear a transação publicamente em exploradores de blockchain.
                      </p>
                    </div>

                    <div className="p-4 bg-muted/50 rounded-lg">
                      <h4 className="font-bold text-sm mb-2">O que são Exploradores de Blockchain?</h4>
                      <p className="text-sm text-muted-foreground">
                        Sites públicos e gratuitos que permitem consultar transações, endereços e blocos em tempo real. 
                        Funcionam como um "extrato bancário público" da blockchain.
                      </p>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Tipos de Crimes */}
                <div>
                  <h3 className="font-bold text-lg mb-3">Tipos de Crimes Comuns com Criptoativos</h3>
                  <div className="grid gap-3">
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-sm">Golpes de Investimento</h4>
                        <p className="text-xs text-muted-foreground">Promessas de retorno garantido, pirâmides financeiras, esquemas Ponzi</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-sm">Phishing de Carteiras</h4>
                        <p className="text-xs text-muted-foreground">Sites falsos que roubam chaves privadas ou seed phrases</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-sm">Ransomware</h4>
                        <p className="text-xs text-muted-foreground">Sequestro de dados com pedido de resgate em criptomoedas</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-sm">Fraude em Exchanges</h4>
                        <p className="text-xs text-muted-foreground">Plataformas falsas de compra/venda de criptomoedas</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-sm">Roubo Direto</h4>
                        <p className="text-xs text-muted-foreground">Acesso não autorizado à carteira da vítima</p>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Alertas Importantes */}
                <div>
                  <h3 className="font-bold text-lg mb-3">Alertas Importantes</h3>
                  <div className="space-y-3">
                    <Alert className="border-destructive bg-destructive/10">
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                      <AlertDescription className="text-sm">
                        <strong>NUNCA compartilhe sua chave privada (seed phrase)</strong> com ninguém. 
                        Quem tem a chave privada tem controle total da carteira.
                      </AlertDescription>
                    </Alert>
                    <Alert className="border-destructive bg-destructive/10">
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                      <AlertDescription className="text-sm">
                        <strong>Transações em blockchain são irreversíveis.</strong> Não há como cancelar ou estornar após confirmação.
                      </AlertDescription>
                    </Alert>
                    <Alert className="border-amber-200 bg-amber-50 dark:bg-amber-950 dark:border-amber-800">
                      <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                      <AlertDescription className="text-sm text-amber-800 dark:text-amber-200">
                        <strong>Cuidado com "recuperadores"</strong> que prometem recuperar criptomoedas perdidas mediante pagamento adiantado. 
                        Muitos são golpistas.
                      </AlertDescription>
                    </Alert>
                    <Alert className="border-amber-200 bg-amber-50 dark:bg-amber-950 dark:border-amber-800">
                      <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                      <AlertDescription className="text-sm text-amber-800 dark:text-amber-200">
                        <strong>Golpistas usam múltiplas carteiras intermediárias</strong> para dificultar rastreamento. 
                        Documente todas as transações relacionadas.
                      </AlertDescription>
                    </Alert>
                  </div>
                </div>

                <Separator />

                {/* Onde Denunciar */}
                <div>
                  <h3 className="font-bold text-lg mb-3">Onde Denunciar</h3>
                  <ul className="text-sm space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Delegacia especializada em crimes cibernéticos</strong> da sua cidade</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Polícia Federal</strong> (crimes interestaduais/internacionais)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>CVM (Comissão de Valores Mobiliários)</strong> - para fraudes de investimento</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Banco Central</strong> - para pirâmides financeiras</span>
                    </li>
                  </ul>
                </div>

                <Separator />

                {/* Checklist */}
                <div className="bg-primary/5 p-4 rounded-lg">
                  <h3 className="font-bold text-base mb-3 flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    Checklist Rápido
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">Quando sofrer crime com criptoativos:</p>
                  <div className="grid gap-2 text-sm">
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" className="mt-1" />
                      <span>Parei de fazer novas transações</span>
                    </label>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" className="mt-1" />
                      <span>Capturei endereço da minha carteira</span>
                    </label>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" className="mt-1" />
                      <span>Capturei endereço da carteira do criminoso</span>
                    </label>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" className="mt-1" />
                      <span>Copiei o Hash/TxID da transação</span>
                    </label>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" className="mt-1" />
                      <span>Identifiquei a rede blockchain utilizada</span>
                    </label>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" className="mt-1" />
                      <span>Tirei screenshot do explorador de blockchain</span>
                    </label>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" className="mt-1" />
                      <span>Salvei URL da transação no explorador</span>
                    </label>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" className="mt-1" />
                      <span>Documentei toda a comunicação com o golpista</span>
                    </label>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" className="mt-1" />
                      <span>Organizei evidências em pasta específica</span>
                    </label>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" className="mt-1" />
                      <span>Registrei boletim de ocorrência</span>
                    </label>
                  </div>
                </div>

                {/* Dicas Extras */}
                <div>
                  <h3 className="font-bold text-base mb-3">Dicas Extras</h3>
                  <ul className="text-sm space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Use exploradores públicos:</strong> São gratuitos e mostram todas as transações</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Anote valores:</strong> Valor enviado, taxas de rede (gas fees), valor recebido</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Horários:</strong> Blockchain usa UTC, anote também seu horário local</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Múltiplas transações:</strong> Se fez várias transações, documente todas</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Contratos inteligentes:</strong> Se interagiu com contrato, anote o endereço do contrato também</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Backup:</strong> Faça backup das provas em mais de um lugar</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* TELEGRAM */}
          <div id="telegram" className="scroll-mt-24">
            <Card className="border-2">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-background">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <MessageCircle className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>
                      Crimes no Telegram
                    </CardTitle>
                    <CardDescription className="text-base">
                      Golpes, grupos criminosos, assédio, vazamento de dados
                    </CardDescription>
                  </div>
                </div>
                <Alert className="mt-4">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>Atenção!</AlertTitle>
                  <AlertDescription>
                    Mensagens podem ser editadas ou apagadas pelo remetente. Documente TUDO antes que seja deletado!
                  </AlertDescription>
                </Alert>
              </CardHeader>
              <CardContent className="space-y-6 pt-6">
                {/* Guia Passo a Passo */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Camera className="h-5 w-5 text-primary" />
                    <h3 className="font-bold text-lg">Guia Passo a Passo</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="border-l-4 border-primary pl-4 py-2">
                      <h4 className="font-bold text-sm mb-1">1. NÃO APAGUE AS MENSAGENS</h4>
                      <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                        <li>• Mantenha todas as conversas intactas</li>
                        <li>• Não saia do grupo/canal suspeito ainda</li>
                        <li>• Não bloqueie o criminoso imediatamente</li>
                      </ul>
                    </div>
                    <div className="border-l-4 border-primary pl-4 py-2">
                      <h4 className="font-bold text-sm mb-1">2. Capture Informações do Usuário/Grupo</h4>
                      <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                        <li>• Nome de usuário (@username)</li>
                        <li>• ID do usuário (se possível visualizar)</li>
                        <li>• Número de telefone (se disponível)</li>
                        <li>• Nome do grupo/canal e link</li>
                        <li>• Foto de perfil</li>
                      </ul>
                    </div>
                    <div className="border-l-4 border-primary pl-4 py-2">
                      <h4 className="font-bold text-sm mb-1">3. Documente as Mensagens</h4>
                      <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                        <li>• Tire screenshots de TODAS as mensagens relevantes</li>
                        <li>• Inclua data e hora visíveis</li>
                        <li>• Capture mensagens de contexto (antes e depois)</li>
                        <li>• Se houver áudios, grave-os</li>
                        <li>• Se houver vídeos, salve-os</li>
                      </ul>
                    </div>
                    <div className="border-l-4 border-primary pl-4 py-2">
                      <h4 className="font-bold text-sm mb-1">4. Exporte a Conversa Completa</h4>
                      <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                        <li>• Desktop: Clique nos 3 pontos → Exportar histórico de chat</li>
                        <li>• Escolha formato HTML ou JSON</li>
                        <li>• Inclua fotos e arquivos</li>
                        <li>• Salve o arquivo exportado</li>
                      </ul>
                    </div>
                    <div className="border-l-4 border-primary pl-4 py-2">
                      <h4 className="font-bold text-sm mb-1">5. Capture Informações Técnicas</h4>
                      <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                        <li>• ID da mensagem (clique em "Copiar link da mensagem")</li>
                        <li>• Horário de envio (UTC e local)</li>
                        <li>• Status de leitura/entrega</li>
                        <li>• Membros do grupo (se aplicável)</li>
                      </ul>
                    </div>
                    <div className="border-l-4 border-primary pl-4 py-2">
                      <h4 className="font-bold text-sm mb-1">6. Documente Mídia e Arquivos</h4>
                      <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                        <li>• Baixe todos os arquivos compartilhados</li>
                        <li>• Salve fotos e vídeos</li>
                        <li>• Capture áudios</li>
                        <li>• Anote nomes originais dos arquivos</li>
                      </ul>
                    </div>
                    <div className="border-l-4 border-primary pl-4 py-2">
                      <h4 className="font-bold text-sm mb-1">7. Organize e Preserve</h4>
                      <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                        <li>• Crie pasta específica</li>
                        <li>• Nomeie arquivos claramente</li>
                        <li>• Mantenha backup em local seguro</li>
                        <li>• Não edite capturas de tela</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Como Exportar Conversa */}
                <div>
                  <h3 className="font-bold text-lg mb-3">Como Exportar Conversa (Desktop)</h3>
                  <div className="bg-muted/50 p-4 rounded-lg space-y-2 text-sm">
                    <p className="font-semibold">Passo a passo:</p>
                    <ol className="space-y-1 ml-4">
                      <li>1. Abra o Telegram Desktop</li>
                      <li>2. Clique na conversa/grupo</li>
                      <li>3. Clique nos 3 pontos (canto superior direito)</li>
                      <li>4. Selecione "Exportar histórico de chat"</li>
                      <li>5. Escolha o que incluir (mensagens, fotos, vídeos, arquivos)</li>
                      <li>6. Clique em "Exportar"</li>
                    </ol>
                  </div>
                </div>

                <Separator />

                {/* Tipos de Crimes */}
                <div>
                  <h3 className="font-bold text-lg mb-3">Tipos de Crimes Comuns no Telegram</h3>
                  <div className="grid gap-3">
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-sm">Golpes Financeiros</h4>
                        <p className="text-xs text-muted-foreground">Investimentos falsos, pirâmides, esquemas Ponzi</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-sm">Grupos Criminosos</h4>
                        <p className="text-xs text-muted-foreground">Organização de atividades ilegais, venda de produtos proibidos</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-sm">Assédio e Ameaças</h4>
                        <p className="text-xs text-muted-foreground">Mensagens ofensivas, perseguição, chantagem</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-sm">Vazamento de Dados (Doxxing)</h4>
                        <p className="text-xs text-muted-foreground">Exposição de dados pessoais sem autorização</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-sm">Extorsão</h4>
                        <p className="text-xs text-muted-foreground">Pedidos de dinheiro sob ameaça</p>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Checklist */}
                <div>
                  <h3 className="font-bold text-lg mb-3">✓ Checklist Rápido</h3>
                  <div className="grid gap-2">
                    <label className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span className="text-sm">Não apaguei as mensagens</span>
                    </label>
                    <label className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span className="text-sm">Capturei @username do criminoso</span>
                    </label>
                    <label className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span className="text-sm">Capturei nome e link do grupo/canal</span>
                    </label>
                    <label className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span className="text-sm">Tirei screenshots de todas as mensagens</span>
                    </label>
                    <label className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span className="text-sm">Exportei histórico completo da conversa</span>
                    </label>
                    <label className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span className="text-sm">Copiei links das mensagens importantes</span>
                    </label>
                    <label className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span className="text-sm">Baixei todos os arquivos/mídias compartilhados</span>
                    </label>
                    <label className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span className="text-sm">Anotei horários (UTC e local)</span>
                    </label>
                    <label className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span className="text-sm">Organizei evidências em pasta específica</span>
                    </label>
                    <label className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span className="text-sm">Registrei boletim de ocorrência</span>
                    </label>
                  </div>
                </div>

                <Separator />

                {/* Dicas Extras */}
                <div>
                  <h3 className="font-bold text-lg mb-3">💡 Dicas Extras</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Mensagens autodestrutivas:</strong> Não deixam rastro, capture IMEDIATAMENTE</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Grupos secretos:</strong> Não aparecem em buscas, anote o link</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Bots:</strong> Podem ser usados para golpes, documente interações</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Edição de mensagens:</strong> Remetente pode editar/apagar, seja rápido</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Backup:</strong> Faça backup em mais de um lugar</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* DISCORD */}
          <div id="discord" className="scroll-mt-24">
            <Card className="border-2">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-background">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Hash className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>
                      Crimes no Discord
                    </CardTitle>
                    <CardDescription className="text-base">
                      Servidores tóxicos, doxxing, grooming, scams, raids
                    </CardDescription>
                  </div>
                </div>
                <Alert className="mt-4">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>Atenção!</AlertTitle>
                  <AlertDescription>
                    Servidores podem ser deletados pelo dono sem aviso. Mensagens podem ser apagadas em massa. Documente TUDO!
                  </AlertDescription>
                </Alert>
              </CardHeader>
              <CardContent className="space-y-6 pt-6">
                {/* Guia Passo a Passo */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Camera className="h-5 w-5 text-primary" />
                    <h3 className="font-bold text-lg">Guia Passo a Passo</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="border-l-4 border-primary pl-4 py-2">
                      <h4 className="font-bold text-sm mb-1">1. NÃO APAGUE AS MENSAGENS</h4>
                      <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                        <li>• Mantenha todas as conversas intactas</li>
                        <li>• Não saia do servidor suspeito ainda</li>
                        <li>• Não bloqueie o usuário imediatamente</li>
                      </ul>
                    </div>
                    <div className="border-l-4 border-primary pl-4 py-2">
                      <h4 className="font-bold text-sm mb-1">2. Capture Informações do Usuário/Servidor</h4>
                      <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                        <li>• Nome de usuário completo (@username)</li>
                        <li>• ID do usuário (ativar Modo Desenvolvedor)</li>
                        <li>• Nome do servidor e ID do servidor</li>
                        <li>• Foto de perfil e banner</li>
                      </ul>
                    </div>
                    <div className="border-l-4 border-primary pl-4 py-2">
                      <h4 className="font-bold text-sm mb-1">3. Documente as Mensagens</h4>
                      <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                        <li>• Tire screenshots de TODAS as mensagens relevantes</li>
                        <li>• Inclua data, hora e ID da mensagem</li>
                        <li>• Capture mensagens de contexto</li>
                        <li>• Se houver áudios/vídeos, grave-os</li>
                        <li>• Documente reações e menções</li>
                      </ul>
                    </div>
                    <div className="border-l-4 border-primary pl-4 py-2">
                      <h4 className="font-bold text-sm mb-1">4. Copie IDs Importantes</h4>
                      <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                        <li>• Ative Modo Desenvolvedor (Configurações → Avançado)</li>
                        <li>• Clique com botão direito → Copiar ID</li>
                        <li>• Copie ID do usuário, servidor, canal, mensagem</li>
                        <li>• Salve todos os IDs em arquivo de texto</li>
                      </ul>
                    </div>
                    <div className="border-l-4 border-primary pl-4 py-2">
                      <h4 className="font-bold text-sm mb-1">5. Capture Informações do Servidor</h4>
                      <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                        <li>• Lista de membros (se possível)</li>
                        <li>• Canais existentes</li>
                        <li>• Regras do servidor</li>
                        <li>• Histórico de moderação (se você for mod)</li>
                        <li>• Logs de auditoria (se tiver acesso)</li>
                      </ul>
                    </div>
                    <div className="border-l-4 border-primary pl-4 py-2">
                      <h4 className="font-bold text-sm mb-1">6. Documente Mídia e Arquivos</h4>
                      <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                        <li>• Baixe todos os arquivos compartilhados</li>
                        <li>• Salve emojis personalizados usados</li>
                        <li>• Capture GIFs e stickers</li>
                        <li>• Anote links compartilhados</li>
                      </ul>
                    </div>
                    <div className="border-l-4 border-primary pl-4 py-2">
                      <h4 className="font-bold text-sm mb-1">7. Organize e Preserve</h4>
                      <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                        <li>• Crie pasta específica</li>
                        <li>• Nomeie arquivos com IDs</li>
                        <li>• Mantenha backup em local seguro</li>
                        <li>• Não edite capturas de tela</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Como Ativar Modo Desenvolvedor */}
                <div>
                  <h3 className="font-bold text-lg mb-3">Como Ativar Modo Desenvolvedor</h3>
                  <div className="bg-muted/50 p-4 rounded-lg space-y-2 text-sm">
                    <p className="font-semibold">Passo a passo:</p>
                    <ol className="space-y-1 ml-4">
                      <li>1. Clique na engrenagem (Configurações do Usuário)</li>
                      <li>2. Vá em "Avançado"</li>
                      <li>3. Ative "Modo Desenvolvedor"</li>
                      <li>4. Agora você pode copiar IDs clicando com botão direito</li>
                    </ol>
                    <div className="mt-3 p-3 bg-primary/10 rounded">
                      <p className="text-xs font-semibold">O que é ID do Discord?</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Número único de 17-19 dígitos que identifica usuários, servidores, canais e mensagens. Essencial para investigações!
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Exemplo: 123456789012345678
                      </p>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Tipos de Crimes */}
                <div>
                  <h3 className="font-bold text-lg mb-3">Tipos de Crimes Comuns no Discord</h3>
                  <div className="grid gap-3">
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-sm">Servidores Tóxicos</h4>
                        <p className="text-xs text-muted-foreground">Assédio coletivo, cyberbullying organizado</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-sm">Doxxing</h4>
                        <p className="text-xs text-muted-foreground">Exposição de dados pessoais (endereço, telefone, documentos)</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-sm">Grooming</h4>
                        <p className="text-xs text-muted-foreground">Aliciamento de menores de idade</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-sm">Scams</h4>
                        <p className="text-xs text-muted-foreground">Golpes de nitro falso, phishing, links maliciosos</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-sm">Raids</h4>
                        <p className="text-xs text-muted-foreground">Ataques coordenados a servidores com spam e invasões</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                      <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-sm">Ameaças e Extorsão</h4>
                        <p className="text-xs text-muted-foreground">Mensagens ameaçadoras, chantagem</p>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Checklist */}
                <div>
                  <h3 className="font-bold text-lg mb-3">✓ Checklist Rápido</h3>
                  <div className="grid gap-2">
                    <label className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span className="text-sm">Não apaguei as mensagens</span>
                    </label>
                    <label className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span className="text-sm">Ativei Modo Desenvolvedor</span>
                    </label>
                    <label className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span className="text-sm">Copiei ID do usuário criminoso</span>
                    </label>
                    <label className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span className="text-sm">Copiei ID do servidor/canal</span>
                    </label>
                    <label className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span className="text-sm">Copiei IDs das mensagens importantes</span>
                    </label>
                    <label className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span className="text-sm">Tirei screenshots de todas as mensagens</span>
                    </label>
                    <label className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span className="text-sm">Copiei links das mensagens</span>
                    </label>
                    <label className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span className="text-sm">Baixei todos os arquivos/mídias compartilhados</span>
                    </label>
                    <label className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span className="text-sm">Documentei membros do servidor (se aplicável)</span>
                    </label>
                    <label className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span className="text-sm">Organizei evidências em pasta específica</span>
                    </label>
                    <label className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                      <input type="checkbox" className="mt-1" />
                      <span className="text-sm">Registrei boletim de ocorrência</span>
                    </label>
                  </div>
                </div>

                <Separator />

                {/* Dicas Extras */}
                <div>
                  <h3 className="font-bold text-lg mb-3">💡 Dicas Extras</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>IDs são permanentes:</strong> Mesmo se usuário mudar nome, ID continua o mesmo</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Servidores podem ser deletados:</strong> Dono pode apagar tudo sem aviso</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Mensagens em massa:</strong> Podem ser apagadas rapidamente, seja rápido</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Webhooks:</strong> Podem ser usados para spam, documente URL do webhook</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Backup múltiplo:</strong> Faça backup em mais de um lugar</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Delegacias Virtuais */}
          <div className="space-y-6">
            <h2 id="boletim" className="scroll-mt-24 text-3xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
              Como registrar o Boletim de Ocorrência?
            </h2>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Delegacias Virtuais
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  Você pode registrar o Boletim de Ocorrência <strong>online</strong>, sem sair de casa, através das delegacias virtuais. Muitos estados brasileiros oferecem esse serviço.
                </p>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Dicas essenciais para o registro:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Registre na delegacia mais próxima ou na modalidade online</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Detalhe o fato e suas circunstâncias (dia, hora, local, se foi praticado na internet etc.)</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Traga informações de redes sociais, chaves PIX, email, contas bancárias, número de telefone, URL etc.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Se esqueceu de algum detalhe, você poderá <strong>aditar o BO</strong> posteriormente</span>
                    </li>
                  </ul>
                </div>
                <Alert>
                  <Shield className="h-4 w-4" />
                  <AlertDescription>
                    Para encontrar a delegacia virtual do seu estado, consulte a seção <strong>"Delegacias Virtuais"</strong>.<br/>No rodapé desta página ou acesse <a href="https://delbarreto.app" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">delbarreto.app</a> para orientações detalhadas de segurança e remoção de conteúdo.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </div>

          {/* Remoção de Conteúdo */}
          <div className="space-y-6">
            <h2 id="remocao" className="scroll-mt-24 text-3xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
              Como remover conteúdo ofensivo da internet?
            </h2>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserX className="h-5 w-5 text-destructive" />
                  Remoção de conteúdo sem Ordem Judicial
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Alert className="border-destructive/50 bg-destructive/5">
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                  <AlertTitle>Exposição de conteúdo íntimo sem autorização</AlertTitle>
                  <AlertDescription>
                    A exposição de conteúdo íntimo sem autorização é <strong>crime previsto na lei brasileira</strong>. Sua remoção <strong>independe de autorização judicial</strong>, conforme estabelecido no art. 21 do Marco Civil da Internet.
                  </AlertDescription>
                </Alert>

                <div className="space-y-3">
                  <h4 className="font-semibold">Você pode solicitar a remoção diretamente nas plataformas:</h4>
                  
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="bg-muted/50 p-3 rounded-lg">
                      <p className="font-semibold text-sm mb-1">Redes Sociais:</p>
                      <ul className="text-sm space-y-1">
                        <li>• Facebook</li>
                        <li>• Instagram</li>
                        <li>• Twitter/X</li>
                        <li>• TikTok</li>
                        <li>• YouTube</li>
                      </ul>
                    </div>
                    
                    <div className="bg-muted/50 p-3 rounded-lg">
                      <p className="font-semibold text-sm mb-1">Outros Serviços:</p>
                      <ul className="text-sm space-y-1">
                        <li>• Google (buscas)</li>
                        <li>• Microsoft</li>
                        <li>• Pinterest</li>
                        <li>• Sites de conteúdo adulto</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Shield className="h-4 w-4 text-primary" />
                    Outras situações que permitem remoção direta:
                  </h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span><strong>Violação de direito autoral:</strong> conteúdo protegido por direitos autorais pode ser removido mediante solicitação direta</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span><strong>Abuso de nuvem:</strong> conteúdo malicioso hospedado em serviços de nuvem (AWS, Google Cloud, etc.) pode ser denunciado diretamente</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span><strong>Phishing e malware:</strong> sites fraudulentos podem ser reportados aos provedores de hospedagem</span>
                    </li>
                  </ul>
                </div>

                <Alert>
                  <FileText className="h-4 w-4" />
                  <AlertDescription>
                    Para acessar os formulários de remoção de cada plataforma e orientações detalhadas, visite <a href="https://delbarreto.app/remo%C3%A7%C3%A3o-de-conte%C3%BAdo" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">delbarreto.app/remoção-de-conteúdo</a>
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </div>

          {/* Final CTA */}
          <Card className="border-2 border-primary bg-primary/5">
            <CardHeader>
              <CardTitle className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>
                Tudo salvo? Agora, vá à polícia ou registre o BO online.
              </CardTitle>
              <CardDescription className="text-base">
                Com todas essas provas salvas no seu celular ou em um pen drive, procure a Delegacia de Polícia mais próxima para registrar um <strong>Boletim de Ocorrência</strong>.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-base mb-4">
                Leve os prints, os links e os comprovantes. Explique tudo ao policial com calma. As provas que você guardou farão toda a diferença.
              </p>
              <p className="text-lg font-semibold text-primary">
                Lembre-se: a sua atitude agora é o primeiro passo para a justiça.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
