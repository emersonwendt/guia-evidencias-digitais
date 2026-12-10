import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { MessageSquare, Send } from "lucide-react";
import { FEEDBACK_URL, CONTATO_EMAIL } from "@/lib/config";
import { trackEvent } from "@/hooks/useAnalytics";

export default function FeedbackForm() {
  const [formData, setFormData] = useState({
    userType: "" as "vitima" | "policial" | "outro" | "",
    name: "",
    email: "",
    message: "",
  });

  const [isPending, setIsPending] = useState(false);
  const [website, setWebsite] = useState(""); // campo-isca contra robôs

  const limpar = () => setFormData({ userType: "", name: "", email: "", message: "" });

  const enviar = async (dados: { userType: string; name: string; email: string; message: string }) => {
    if (website) return; // robô preencheu o campo oculto
    if (!FEEDBACK_URL) {
      // Sem Apps Script configurado: abre o e-mail com a mensagem pronta.
      const corpo = `Perfil: ${dados.userType}\nNome: ${dados.name}\nE-mail: ${dados.email}\n\n${dados.message}`;
      window.location.href = `mailto:${CONTATO_EMAIL}?subject=${encodeURIComponent("Sugestão - Guia de Evidências Digitais")}&body=${encodeURIComponent(corpo)}`;
      return;
    }
    setIsPending(true);
    try {
      // text/plain evita a pré-verificação CORS; o Apps Script lê e.postData.contents.
      await fetch(FEEDBACK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ ...dados, pagina: window.location.href }),
      });
      trackEvent("feedback-enviado", "Feedback enviado");
      toast.success("Feedback enviado com sucesso! Agradecemos sua contribuição.");
      limpar();
    } catch {
      toast.error(`Não foi possível enviar agora. Tente de novo ou escreva para ${CONTATO_EMAIL}.`);
    } finally {
      setIsPending(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validação básica
    if (!formData.userType || !formData.name || !formData.message) {
      toast.error("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    // Validar tipo de usuário
    if (formData.userType !== "vitima" && formData.userType !== "policial" && formData.userType !== "outro") {
      toast.error("Por favor, selecione um tipo de usuário válido.");
      return;
    }

    if (formData.message.trim().length < 10) {
      toast.error("A mensagem deve ter pelo menos 10 caracteres.");
      return;
    }

    await enviar({
      userType: formData.userType,
      name: formData.name,
      email: formData.email,
      message: formData.message,
    });
  };

  return (
    <Card className="border-primary/30">
      <CardHeader>
        <div className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-primary" />
          <CardTitle>Envie seu Feedback</CardTitle>
        </div>
        <CardDescription>
          Ajude-nos a melhorar este guia! Suas sugestões, dúvidas e relatos de experiência são fundamentais para aprimorar o conteúdo.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Tipo de Usuário */}
          <div className="space-y-2">
            <Label htmlFor="userType">Você é: *</Label>
            <Select
              value={formData.userType}
              onValueChange={(value) => setFormData({ ...formData, userType: value as "vitima" | "policial" | "outro" })}
            >
              <SelectTrigger id="userType">
                <SelectValue placeholder="Selecione..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="vitima">Vítima de Cibercrime</SelectItem>
                <SelectItem value="policial">Policial</SelectItem>
                <SelectItem value="outro">Outro (Promotor, Advogado, Pesquisador, etc.)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Nome */}
          <div className="space-y-2">
            <Label htmlFor="name">Nome *</Label>
            <Input
              id="name"
              type="text"
              placeholder="Seu nome"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          {/* Email (opcional) */}
          <div className="space-y-2">
            <Label htmlFor="email">E-mail (opcional)</Label>
            <Input
              id="email"
              type="email"
              placeholder="seu@email.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            <p className="text-xs text-muted-foreground">
              Informe seu e-mail caso queira receber uma resposta.
            </p>
          </div>

          {/* Mensagem */}
          <div className="space-y-2">
            <Label htmlFor="message">Mensagem *</Label>
            <Textarea
              id="message"
              placeholder="Descreva sua sugestão, dúvida ou relato de experiência..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={6}
              required
            />
          </div>

          {/* Campo-isca: invisível para pessoas */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            className="hidden"
            aria-hidden="true"
          />

          {/* Botão de Envio */}
          <Button type="submit" disabled={isPending} className="w-full">
            {isPending ? (
              <>Enviando...</>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Enviar Feedback
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
