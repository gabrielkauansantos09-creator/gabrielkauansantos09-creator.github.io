# Descalcell — site institucional e orçamento

Site de uma página para a **Descalcell Telefonia e Assistência Técnica** (Descalvado–SP),
feito para transformar busca no Google em **ligação/WhatsApp**, orçamento e visita à loja.

- **Stack:** Astro 5 + TypeScript, HTML/CSS/JS puro nos componentes, zero framework de UI.
- **Saída:** estática (`dist/`).
- **Conteúdo:** 100% em `content/*.json`.
- **Dados usados:** apenas os da ficha comercial. Nada de preço, prazo, garantia, foto ou
  depoimento inventado.

## Comandos

```bash
npm install
npm run dev            # http://127.0.0.1:4322
npm run build          # gera dist/
npm run preview
npm run typecheck      # astro check
npm run lint           # eslint
npm run test           # playwright (fluxos + axe + mobile)
npm run check:publish  # FALHA enquanto houver pendência bloqueante
```

## Estrutura

```
content/
  site.json          dados da loja (endereço, CEP, telefone, horários informados, nota)
  servicos.json      celulares, tablets, diagnóstico
  processo.json      etapas do atendimento
  faq.json           perguntas frequentes
  depoimentos.json   desabilitado até autorização escrita
  pendencias.json    pendências reais (fonte do check:publish)
src/
  pages/index.astro  composição das seções
  components/        Header, Hero, Servicos, Processo, Orcamento, Bancada,
                     Avaliacoes, Sobre, Localizacao, Faq, Footer, CtaFlutuante, Icone
  layouts/Base.astro head, SEO, Open Graph, JSON-LD LocalBusiness
  lib/               conteúdo tipado, WhatsApp, horários, mapa
  scripts/ui.ts      header, menu, reveals, formulário, mapa, movimento
  styles/global.css  tokens, reset, tipografia, botões
  assets/imagens/    imagens ilustrativas (AVIF/WebP no build)
scripts/check-publish.mjs
tests/                site.spec.ts, mobile.spec.ts
```

## Regras embutidas no código

- **WhatsApp:** enquanto `site.whatsapp.numero` for `null`, todo CTA aponta para `tel:` e o
  formulário de orçamento é substituído por “peça pelo telefone”. O número `5500000000000`
  só existe em desenvolvimento.
- **Horário:** exibido como *informado em diretório público*, com aviso para confirmar. Só entra
  no JSON-LD quando `site.horarios.confirmado` for `true`.
- **Preços, prazos e garantia:** não aparecem em lugar nenhum enquanto não confirmados.
- **Depoimentos:** lista vazia e desabilitada; só renderiza com `autorizadoEm`.
- **Imagens:** todas ilustrativas e legendadas como tal.

## Pendências

```bash
npm run check:publish   # hoje: FALHA (11 bloqueantes de 15)
```

Lista completa com motivo em `content/pendencias.json`.

## Publicação (não realizada)

Nada foi publicado, commitado ou implantado. Antes de publicar: resolver as pendências,
trocar o domínio em `astro.config.mjs`/`public/robots.txt`, substituir as imagens por fotos
reais autorizadas e rodar Lighthouse mobile.
