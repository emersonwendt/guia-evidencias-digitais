/**
 * Guia de Evidências Digitais — recebe as sugestões do formulário do site,
 * grava na planilha e avisa por e-mail.
 * Instalação: ver COMO-CONFIGURAR.txt nesta pasta.
 */
const NOTIFICAR = 'seu-email@exemplo.com';
const ABA = 'Sugestões';
const PERFIS = { vitima: 'Vítima', policial: 'Policial', outro: 'Outro' };

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    const nome = String(d.name || '').slice(0, 120).trim();
    const email = String(d.email || '').slice(0, 160).trim();
    const msg = String(d.message || '').slice(0, 5000).trim();
    const perfil = PERFIS[d.userType] || 'Outro';
    if (!nome || msg.length < 10) return resposta({ ok: false });

    const planilha = SpreadsheetApp.getActiveSpreadsheet();
    let aba = planilha.getSheetByName(ABA);
    if (!aba) {
      aba = planilha.insertSheet(ABA);
      aba.appendRow(['Data', 'Perfil', 'Nome', 'E-mail', 'Mensagem', 'Página', 'Situação']);
      aba.setFrozenRows(1);
    }
    aba.appendRow([new Date(), perfil, nome, email, msg, String(d.pagina || '').slice(0, 300), 'nova']);

    MailApp.sendEmail({
      to: NOTIFICAR,
      replyTo: email || NOTIFICAR,
      subject: '[Guia de Evidências] Nova sugestão de ' + nome + ' (' + perfil + ')',
      body: 'Perfil: ' + perfil + '\nNome: ' + nome + '\nE-mail: ' + (email || '(não informado)') +
            '\n\n' + msg + '\n\nPlanilha: ' + planilha.getUrl(),
    });
    return resposta({ ok: true });
  } catch (err) {
    return resposta({ ok: false, erro: String(err) });
  }
}

function doGet() {
  return resposta({ ok: true, servico: 'Guia de Evidências Digitais - feedback' });
}

function resposta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
