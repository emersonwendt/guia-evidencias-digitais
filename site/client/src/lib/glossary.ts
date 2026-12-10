// Dicionário de termos técnicos com explicações
export const glossary: Record<string, string> = {
  // Termos de Criptografia e Segurança
  "hash": "Função matemática que transforma dados em uma sequência única de caracteres (impressão digital). Qualquer alteração nos dados originais muda completamente o hash, permitindo verificar se algo foi modificado.",
  "hash SHA-256": "Algoritmo de hash criptográfico que gera uma sequência de 64 caracteres hexadecimais. É usado para garantir a integridade de evidências digitais, pois qualquer alteração no arquivo original produz um hash completamente diferente.",
  "blockchain": "Tecnologia de registro distribuído onde transações são agrupadas em blocos encadeados cronologicamente. Cada bloco contém um hash do bloco anterior, tornando impossível alterar registros passados sem detecção.",
  "TxID": "Transaction ID (Identificador de Transação) - código único que identifica uma transação específica em uma blockchain. Funciona como um número de protocolo que permite rastrear e verificar a transação.",
  "carteira digital": "Software ou hardware que armazena chaves criptográficas para acessar e gerenciar criptomoedas. Cada carteira tem um endereço único (como um número de conta bancária) usado para enviar e receber fundos.",
  "endereço de carteira": "Sequência alfanumérica única que identifica uma carteira de criptomoedas, similar a um número de conta bancária. Usado para enviar e receber transações na blockchain.",
  
  // Termos de Forense Digital
  "cadeia de custódia": "Registro documentado de todas as pessoas que manusearam uma evidência, desde sua coleta até apresentação em juízo. Garante que a prova não foi adulterada e mantém sua validade legal.",
  "metadados": "Informações sobre um arquivo ou mensagem que não fazem parte do conteúdo principal. Exemplos: data de criação, autor, localização GPS, dispositivo usado, horário de envio. São fundamentais como evidência.",
  "timestamp": "Marca temporal que registra exatamente quando algo aconteceu (data e hora). Em investigações, comprova a cronologia dos eventos e é essencial para estabelecer linha do tempo.",
  "timestamp UTC": "Horário Universal Coordenado - padrão de tempo global usado em sistemas digitais. Permite sincronizar eventos em diferentes fusos horários, essencial para investigações interestaduais.",
  "screenshot": "Captura de tela - imagem que registra exatamente o que estava sendo exibido na tela do dispositivo em determinado momento. É uma das formas mais comuns de preservar evidências digitais.",
  "print screen": "Ação de capturar a tela do computador ou celular, gerando uma imagem do conteúdo exibido. Sinônimo de screenshot.",
  
  // Termos de Redes e Internet
  "IP": "Internet Protocol (Protocolo de Internet) - número único que identifica um dispositivo conectado à internet. Pode ajudar a rastrear a origem de mensagens ou acessos, embora possa ser mascarado.",
  "URL": "Uniform Resource Locator (Localizador Uniforme de Recursos) - endereço completo de uma página ou recurso na internet. Exemplo: https://exemplo.com/pagina",
  "link": "Endereço clicável que leva a outra página, arquivo ou recurso na internet. Em crimes digitais, links falsos são comumente usados em golpes de phishing.",
  "phishing": "Golpe onde criminosos se passam por empresas ou pessoas confiáveis para roubar dados pessoais, senhas ou dinheiro. Geralmente feito por e-mail, SMS ou mensagens falsas.",
  
  // Termos de Plataformas
  "ID": "Identificador único atribuído a usuários, mensagens, posts ou outros elementos em plataformas digitais. Permite localizar e referenciar conteúdo específico mesmo após exclusão.",
  "ID de usuário": "Número único que identifica um perfil em uma plataforma, independente de mudanças de nome ou foto. Essencial para rastrear autores de crimes mesmo após alterações no perfil.",
  "ID de mensagem": "Código único que identifica uma mensagem específica em plataformas como Discord ou Telegram. Permite localizar e referenciar mensagens exatas em investigações.",
  
  // Termos Jurídicos e Processuais
  "boletim de ocorrência": "Documento oficial que registra um crime ou incidente na polícia. É o primeiro passo formal para iniciar uma investigação e pode ser feito presencialmente ou online em muitos estados.",
  "BO": "Sigla de Boletim de Ocorrência - registro oficial de um crime na polícia.",
  "inquérito policial": "Procedimento investigativo conduzido pela polícia para apurar autoria e circunstâncias de um crime. Reúne provas que serão usadas pelo Ministério Público para denunciar o autor.",
  "laudo pericial": "Documento técnico elaborado por perito que analisa evidências digitais de forma científica. Tem valor probatório em processos judiciais e explica tecnicamente o que foi encontrado.",
  
  // Termos de Crimes Digitais
  "cyberbullying": "Assédio, intimidação ou humilhação repetida usando meios digitais (redes sociais, mensagens, etc.). Pode configurar crimes como injúria, difamação, ameaça ou constrangimento ilegal.",
  "doxxing": "Exposição não autorizada de informações pessoais de alguém na internet (endereço, telefone, documentos, etc.) com intenção de causar dano, constrangimento ou facilitar outros crimes.",
  "grooming": "Aliciamento de menores - quando adultos criam laços emocionais com crianças/adolescentes pela internet com intenção de abuso sexual. É crime grave previsto no Estatuto da Criança e do Adolescente.",
  "revenge porn": "Divulgação não autorizada de conteúdo íntimo (fotos, vídeos) com intenção de vingança ou humilhação. É crime específico previsto no Código Penal com pena de 1 a 5 anos de prisão.",
  "deepfake": "Vídeo, áudio ou imagem manipulados por inteligência artificial para fazer parecer que alguém disse ou fez algo que nunca aconteceu. Usado em golpes, difamação e pornografia não consensual.",
  
  // Termos de Criptomoedas
  "criptomoeda": "Moeda digital descentralizada que usa criptografia para segurança. Exemplos: Bitcoin, Ethereum, USDT. Transações são registradas em blockchain e são difíceis de reverter.",
  "Bitcoin": "Primeira e mais conhecida criptomoeda, criada em 2009. Símbolo: BTC. Transações são públicas e rastreáveis através da blockchain do Bitcoin.",
  "Ethereum": "Plataforma de blockchain que permite contratos inteligentes e tem sua própria criptomoeda (ETH). Segunda maior criptomoeda em valor de mercado.",
  "rede blockchain": "Sistema específico de blockchain onde transações ocorrem. Exemplos: rede Bitcoin, rede Ethereum, rede Binance Smart Chain. Cada rede tem suas próprias regras e criptomoedas.",
  "exchange": "Plataforma online para comprar, vender e trocar criptomoedas. Exemplos: Binance, Coinbase, Mercado Bitcoin. Algumas exchanges exigem identificação dos usuários.",
  "wallet": "Carteira digital - software ou hardware que armazena chaves para acessar criptomoedas. Pode ser online (hot wallet) ou offline (cold wallet).",
};

// Função auxiliar para obter definição de um termo
export function getGlossaryDefinition(term: string): string | undefined {
  const normalizedTerm = term.toLowerCase().trim();
  return glossary[normalizedTerm];
}

// Lista de todos os termos disponíveis (útil para autocomplete ou listagem)
export const glossaryTerms = Object.keys(glossary).sort();
