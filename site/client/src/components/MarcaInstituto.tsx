/** Selo "Instituto Codex Zero" com o símbolo "0" (fundo escuro próprio do símbolo). */
export default function MarcaInstituto({
  tamanho = "sm",
  legenda = "Projeto complementar do",
}: {
  tamanho?: "sm" | "md" | "lg";
  legenda?: string;
}) {
  const alt = { sm: "h-8 w-[26px]", md: "h-11 w-9", lg: "h-16 w-[52px]" }[tamanho];
  return (
    <a
      href="https://codexzero.org.br"
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-2.5 rounded-xl text-left"
      aria-label="Instituto Codex Zero (abre em nova aba)"
    >
      <img
        src="/images/codexzero-simbolo.png"
        alt=""
        className={`${alt} shrink-0 rounded-md bg-black object-contain ring-1 ring-black/10`}
      />
      <span className="leading-tight">
        <span className="block text-[11px] uppercase tracking-wide text-muted-foreground">{legenda}</span>
        <span className="block text-sm font-semibold text-foreground group-hover:text-[#7c4dff] transition-colors">
          Instituto Codex Zero
        </span>
      </span>
    </a>
  );
}
