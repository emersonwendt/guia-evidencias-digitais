import { Link } from "wouter";
import {
  Shield,
  Users,
  FileText,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  Hand,
  Camera,
  Lock,
  Phone,
  Ban,
} from "lucide-react";
import { DownloadPdfButton } from "@/components/DownloadPdfButton";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MarcaInstituto from "@/components/MarcaInstituto";

const PASSOS = [
  { icone: Hand, titulo: "Pare", texto: "Não responda mais, não ameace nem tente se vingar. Apenas interrompa o contato." },
  {
    icone: Camera,
    titulo: "Registre",
    texto: "Tire prints da tela inteira, com data e hora, o perfil, a conversa completa e o link (URL).",
  },
  { icone: Lock, titulo: "Proteja", texto: "Troque as senhas das contas afetadas e ative a verificação em duas etapas." },
];

const PORQUE = [
  {
    icone: AlertCircle,
    titulo: "Dados voláteis",
    texto: "Conversas, e-mails e transações podem ser apagados em instantes. A vítima é a primeira linha de preservação.",
  },
  {
    icone: CheckCircle2,
    titulo: "Protocolos padronizados",
    texto: "Orientações claras para policiais garantem a integridade da cadeia de custódia desde o primeiro contato.",
  },
  {
    icone: FileText,
    titulo: "Baseado em pesquisa",
    texto: "Fundamentado em pesquisa empírica com policiais de 24 unidades da federação e literatura especializada.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      {/* Abertura */}
      <section className="bg-gradient-to-br from-primary/10 via-accent/20 to-background py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl space-y-5 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <AlertCircle className="h-4 w-4" />
              Orientações práticas, gratuitas e em linguagem simples
            </span>
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl" style={{ fontFamily: "var(--font-display)" }}>
              Preservar evidências digitais salva investigações
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground md:text-xl">
              Um guia para vítimas de crimes na internet e um protocolo para policiais na coleta inicial das provas.
              Escolha o seu caminho:
            </p>
          </div>

          {/* Dois caminhos */}
          <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
            <Link
              href="/vitimas"
              className="group flex flex-col rounded-2xl border-2 border-destructive/30 bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-destructive hover:shadow-lg"
            >
              <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
                <Users className="h-7 w-7" />
              </span>
              <span className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
                Sou vítima
              </span>
              <span className="mt-2 flex-1 text-muted-foreground">
                O que fazer agora, passo a passo por tipo de crime: ameaças, golpes, PIX, e-mail falso, redes sociais,
                criptoativos e mais.
              </span>
              <span className="mt-5 inline-flex items-center gap-2 font-semibold text-destructive">
                Ver orientações <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>

            <Link
              href="/policiais"
              className="group flex flex-col rounded-2xl border-2 border-primary/30 bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
            >
              <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Shield className="h-7 w-7" />
              </span>
              <span className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
                Sou policial
              </span>
              <span className="mt-2 flex-1 text-muted-foreground">
                Protocolo do primeiro atendimento: fluxograma, checklist, normativas, preservação forense e cadeia de
                custódia.
              </span>
              <span className="mt-5 inline-flex items-center gap-2 font-semibold text-primary">
                Ver protocolo <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>

          <div className="mt-8 flex justify-center">
            <DownloadPdfButton type="complete" variant="outline" size="lg" />
          </div>
        </div>
      </section>

      {/* Regra de ouro */}
      <section className="py-16">
        <div className="container max-w-5xl">
          <div className="rounded-3xl border-2 border-destructive/30 bg-destructive/5 p-6 md:p-10">
            <div className="flex flex-col items-start gap-4 md:flex-row md:items-center">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-destructive text-white">
                <Ban className="h-7 w-7" />
              </span>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-destructive">A regra de ouro</p>
                <h2 className="text-2xl font-bold md:text-3xl" style={{ fontFamily: "var(--font-display)" }}>
                  Não apague nada.
                </h2>
                <p className="text-muted-foreground">
                  Mensagens, fotos, áudios, e-mails e perfis são as provas do crime, por mais ofensivos que sejam.
                </p>
              </div>
            </div>

            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {PASSOS.map(({ icone: Icone, titulo, texto }, i) => (
                <li key={titulo} className="rounded-2xl bg-card p-5 shadow-sm">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">
                      {i + 1}
                    </span>
                    <Icone className="h-5 w-5 text-primary" aria-hidden />
                    <span className="text-lg font-bold">{titulo}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{texto}</p>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-card p-5 md:flex-row md:items-center">
              <p className="flex items-center gap-3 font-medium">
                <Phone className="h-5 w-5 shrink-0 text-destructive" aria-hidden />
                <span>
                  Em perigo imediato, ligue <strong className="text-destructive">190</strong>. Violência contra a
                  mulher: <strong className="text-destructive">180</strong>.
                </span>
              </p>
              <Link href="/vitimas" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
                Guia completo para vítimas <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Por que */}
      <section className="bg-card py-16">
        <div className="container">
          <div className="mb-10 text-center">
            <h2 className="mb-3 text-3xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
              Por que este guia é importante?
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              A fase inicial da coleta de evidências é crítica. Dados voláteis podem ser perdidos em segundos,
              comprometendo toda a investigação.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {PORQUE.map(({ icone: Icone, titulo, texto }) => (
              <div key={titulo} className="rounded-2xl border bg-background p-6">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icone className="h-6 w-6" />
                </span>
                <h3 className="mb-2 text-lg font-semibold">{titulo}</h3>
                <p className="text-sm text-muted-foreground">{texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instituto */}
      <section className="py-14">
        <div className="container max-w-4xl">
          <div className="flex flex-col items-center gap-6 rounded-3xl border bg-gradient-to-br from-[#7c4dff]/5 to-background p-8 text-center md:flex-row md:text-left">
            <div className="shrink-0">
              <MarcaInstituto tamanho="lg" />
            </div>
            <p className="text-muted-foreground">
              O Guia de Evidências Digitais é um projeto complementar do Instituto Codex Zero, associação sem fins
              lucrativos de ciência, tecnologia e inovação. Tem sugestões?{" "}
              <Link href="/feedback" className="font-semibold text-primary hover:underline">
                Conte para nós
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
