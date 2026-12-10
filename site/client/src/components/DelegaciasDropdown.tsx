import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ExternalLink } from "lucide-react";
import { trackEvent } from "@/hooks/useAnalytics";

const delegacias = [
  { estado: "Acre", sigla: "AC", url: "https://delegaciavirtual.sinesp.gov.br/portal/" },
  { estado: "Alagoas", sigla: "AL", url: "https://delegaciavirtual.sinesp.gov.br/portal/" },
  { estado: "Amapá", sigla: "AP", url: "https://delegaciavirtual.sinesp.gov.br/portal/" },
  { estado: "Amazonas", sigla: "AM", url: "https://delegaciavirtual.sinesp.gov.br/portal/" },
  { estado: "Bahia", sigla: "BA", url: "https://www.ba.gov.br/policiacivil/646/delegacia-virtual" },
  { estado: "Ceará", sigla: "CE", url: "https://www.delegaciaeletronica.ce.gov.br/beo/" },
  { estado: "Distrito Federal", sigla: "DF", url: "https://delegaciaeletronica.pcdf.df.gov.br/" },
  { estado: "Espírito Santo", sigla: "ES", url: "https://delegaciaonline.sesp.es.gov.br/" },
  { estado: "Goiás", sigla: "GO", url: "https://goias.gov.br/policiacivil/delegacia-virtual-pcgo/" },
  { estado: "Maranhão", sigla: "MA", url: "https://delegaciavirtual.sinesp.gov.br/portal/" },
  { estado: "Mato Grosso", sigla: "MT", url: "https://delegaciadigital.pjc.mt.gov.br/" },
  { estado: "Mato Grosso do Sul", sigla: "MS", url: "https://devir.pc.ms.gov.br/" },
  { estado: "Minas Gerais", sigla: "MG", url: "https://delegaciavirtual.sids.mg.gov.br/" },
  { estado: "Pará", sigla: "PA", url: "https://delegaciavirtual.sinesp.gov.br/portal/" },
  { estado: "Paraíba", sigla: "PB", url: "https://delegaciavirtual.sinesp.gov.br/portal/" },
  { estado: "Paraná", sigla: "PR", url: "https://www.policiacivil.pr.gov.br/BO" },
  { estado: "Pernambuco", sigla: "PE", url: "https://servicos.sds.pe.gov.br/delegacia/" },
  { estado: "Piauí", sigla: "PI", url: "https://delegaciavirtual.sinesp.gov.br/portal/" },
  { estado: "Rio de Janeiro", sigla: "RJ", url: "https://delegaciaonline.pcivil.rj.gov.br/" },
  { estado: "Rio Grande do Norte", sigla: "RN", url: "https://delegaciavirtual.sinesp.gov.br/portal/" },
  { estado: "Rio Grande do Sul", sigla: "RS", url: "https://www.delegaciaonline.rs.gov.br/" },
  { estado: "Rondônia", sigla: "RO", url: "https://delegaciavirtual.sinesp.gov.br/portal/" },
  { estado: "Roraima", sigla: "RR", url: "https://delegaciavirtual.sinesp.gov.br/portal/" },
  { estado: "Santa Catarina", sigla: "SC", url: "https://delegaciavirtual.sc.gov.br/" },
  { estado: "São Paulo", sigla: "SP", url: "https://www.delegaciaeletronica.policiacivil.sp.gov.br/" },
  { estado: "Sergipe", sigla: "SE", url: "https://delegaciavirtual.sinesp.gov.br/portal/" },
  { estado: "Tocantins", sigla: "TO", url: "https://delegaciavirtual.sinesp.gov.br/portal/" },
];

export default function DelegaciasDropdown() {
  const handleEstadoChange = (sigla: string) => {
    const delegacia = delegacias.find(d => d.sigla === sigla);
    if (delegacia) {
      trackEvent(`delegacia-${delegacia.sigla}`, `Delegacia virtual (${delegacia.sigla})`);
      window.open(delegacia.url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <ExternalLink className="h-4 w-4" />
        <span>Selecione seu estado para acessar a delegacia virtual:</span>
      </div>
      <Select onValueChange={handleEstadoChange}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Escolha seu estado..." />
        </SelectTrigger>
        <SelectContent>
          {delegacias.map((delegacia) => (
            <SelectItem key={delegacia.sigla} value={delegacia.sigla}>
              {delegacia.estado} ({delegacia.sigla})
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
