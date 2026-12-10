import { SITE_URL } from "@/lib/config";

/** Capa que só aparece na impressão / PDF (ocupa a primeira página). */
export default function PrintCapa({
  publico,
  titulo,
  subtitulo,
  qr,
}: {
  publico: string;
  titulo: string;
  subtitulo: string;
  qr: string;
}) {
  const hoje = new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
  return (
    <section className="print-capa" aria-hidden="true">
      <div className="print-capa-faixa">
        <span className="print-capa-escudo">⛨</span>
        <div>
          <p className="print-capa-marca">Guia de Evidências Digitais</p>
          <p className="print-capa-lema">Protegendo provas, garantindo justiça</p>
        </div>
      </div>

      <div className="print-capa-corpo">
        <p className="print-capa-publico">{publico}</p>
        <h1 className="print-capa-titulo">{titulo}</h1>
        <p className="print-capa-subtitulo">{subtitulo}</p>
      </div>

      <div className="print-capa-rodape">
        <div className="print-capa-autoria">
          <p>
            <strong>Responsável:</strong> Emerson Wendt
          </p>
          <p>Versão gerada em {hoje}</p>
          <p>
            Versão sempre atualizada: <strong>{SITE_URL.replace("https://", "")}</strong>
          </p>
          <div className="print-capa-instituto">
            <img src="/images/codexzero-simbolo.png" alt="" />
            <span>
              Projeto complementar do
              <br />
              <strong>Instituto Codex Zero</strong>
            </span>
          </div>
        </div>
        <img className="print-capa-qr" src={qr} alt="QR code do site" />
      </div>
    </section>
  );
}
