# Guia de Evidências Digitais

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25060031.svg)](https://doi.org/10.5281/zenodo.25060031)

**Site:** <https://guiadeevidencias.com.br>

Guia gratuito, em linguagem simples, para a **preservação de provas digitais** em crimes cibernéticos. Tem duas partes:

- **Para vítimas**: o que fazer antes de procurar a polícia, passo a passo por tipo de crime (ameaças, golpes e PIX, e-mail falso, conta invadida, WhatsApp, Instagram, Facebook, TikTok, X, Telegram, Discord, criptoativos), como registrar o boletim de ocorrência e como pedir a remoção de conteúdo.
- **Para policiais**: protocolo de coleta inicial de evidências digitais com a vítima. Inclui fluxograma operacional em português e inglês, checklist em três fases, normativas (Portaria SENASP 82/2014, POP de Informática Forense 2024, proposta do CNMP de 2025), preservação forense (hash, carimbo de tempo UTC, logs de PIX) e checklist de conformidade com a cadeia de custódia.

As duas partes podem ser salvas em PDF pelo próprio site, com capa, sumário e paginação.

O protocolo foi desenvolvido com base em pesquisa empírica com policiais civis de 24 unidades da federação (Wendt, 2024).

É um projeto complementar do [Instituto Codex Zero](https://codexzero.org.br).

## Estrutura

```
site/                     aplicação React 19 + Vite + Tailwind 4 (página estática)
  client/src/pages/       Início, Vítimas, Policiais, Sugestões, Imprimir (guia completo)
  client/src/components/  cabeçalho, rodapé, índice, capa do PDF, formulário etc.
  client/public/          imagens, fluxogramas, QR codes, robots, sitemap, _headers
feedback-apps-script/     Google Apps Script que recebe as sugestões numa planilha
```

## Como rodar

Requer Node.js 20 ou mais recente.

```bash
cd site
npm install
npm run dev       # http://localhost:5180
npm run build     # gera site/dist
npm run check     # verificação de tipos
```

O conteúdo de `site/dist` é estático e pode ser publicado em qualquer hospedagem. O site oficial usa o Cloudflare Pages; o arquivo `_headers` traz os cabeçalhos de segurança e de cache.

Configurações em `site/client/src/lib/config.ts`:

- `FEEDBACK_URL`: endereço `/exec` do Apps Script de sugestões. Se ficar vazio, o formulário abre o e-mail com a mensagem pronta.
- `CONTATO_EMAIL`: e-mail de contato.

A contagem de acessos usa o [GoatCounter](https://www.goatcounter.com), que não usa cookies.

## Licenças

- **Código-fonte**: [MIT](LICENSE).
- **Conteúdo** (textos das orientações e do protocolo, glossário, fluxogramas e demais imagens): [Creative Commons Atribuição-NãoComercial 4.0 Internacional (CC BY-NC 4.0)](LICENSE-CONTEUDO.md). Você pode copiar, adaptar e distribuir o conteúdo, inclusive em delegacias, escolas e órgãos públicos, desde que cite a autoria e não faça uso comercial.
- O nome e o símbolo do **Instituto Codex Zero** são marcas do Instituto e não estão incluídos em nenhuma das licenças.

## Como citar

Use o arquivo [CITATION.cff](CITATION.cff) (o GitHub mostra o botão "Cite this repository"). Em ABNT:

> WENDT, Emerson. **Guia de Evidências Digitais**: preservação de provas em crimes cibernéticos. Versão 2.0.0. [*S. l.*]: Instituto Codex Zero, 2026. DOI: 10.5281/zenodo.25060031. Disponível em: https://guiadeevidencias.com.br.

## Sugestões e correções

Pela página [Sugestões](https://guiadeevidencias.com.br/feedback) do site, ou abrindo uma *issue* neste repositório.

Este guia não substitui a orientação de um advogado ou da autoridade policial.
