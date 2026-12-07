# Imagens — Descalcell

> **Todas as imagens são ILUSTRATIVAS (geradas por IA).** Não são fotografias da loja nem da
> bancada da Descalcell. Enquanto estiverem no site aparecem legendadas como “imagem
> ilustrativa”. A troca por fotos reais autorizadas é pendência bloqueante
> (`content/pendencias.json` → `fotos-reais`).

Arquivos em `src/assets/imagens/`, importados por `src/lib/imagens.ts` e otimizados no build
(AVIF/WebP + `srcset`).

| Arquivo | Onde | Proporção | Texto alternativo |
|---|---|---|---|
| `hero-bancada.jpg` | Hero (tela cheia) | 16:9 (1392×752) | Bancada de assistência técnica com celular aberto, ferramentas de precisão e luz azul |
| `troca-tela.jpg` | Bancada | 4:3 | Mãos usando ventosa e espátula para separar a tela de um celular |
| `diagnostico.jpg` | Bancada | 4:3 | Microscópio sobre placa de celular com pinça e ferro de solda ao lado |
| `bancada.jpg` | Bancada | 4:3 | Bancada organizada com chaves de precisão, pinças e bandeja de parafusos |
| `tablet-reparo.jpg` | Sobre | 4:3 | Tablet aberto na bancada com ferramentas de precisão ao lado |
| `public/og-descalcell.jpg` | Open Graph (cópia do hero) | 1392×752 | — |

## Regras

- Não usar como prova de serviço real nem afirmar que a loja executa exatamente o que a foto mostra.
- Não ilustrar preço, prazo ou garantia.
- Fotos reais devem manter a proporção 4:3 (e 16:9 no hero) para não gerar CLS.
