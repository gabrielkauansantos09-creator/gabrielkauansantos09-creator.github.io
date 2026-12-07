# Checklist — Descalcell

**x** = verificado · **–** = não verificado · **P** = pendente do cliente

## Conteúdo e anti-invenção

- [x] Nenhum preço, prazo ou condição de garantia inventados
- [x] Nenhum tipo de reparo específico afirmado (tela, bateria, placa)
- [x] Nenhum depoimento ou review copiado
- [x] Nenhuma história da empresa, fundação ou nome de proprietário
- [x] Nenhuma menção a celulares usados (não confirmado)
- [x] Horário exibido com aviso de que veio de diretório público
- [x] Nota do Google com fonte, sem data inventada
- [x] Imagens ilustrativas legendadas
- [P] Revisão dos textos pelo dono
- [P] Horário, serviços detalhados, garantia, preços e prazos confirmados

## Estrutura

- [x] Header fixo, transparente sobre o hero, sólido ao rolar
- [x] Hero em tela cheia com título em duas linhas (segunda em itálico) e dois CTAs
- [x] Serviços (celulares, tablets, diagnóstico)
- [x] Como funciona em quatro etapas
- [x] Orçamento com formulário → mensagem pronta no WhatsApp
- [x] Bancada com três imagens ilustrativas legendadas
- [x] Avaliações (nota agregada; depoimentos ocultos)
- [x] Sobre com endereço, CEP e telefone
- [x] Localização com horários, mapa sob demanda e “Como chegar”
- [x] FAQ com seis perguntas respondidas só com dados confirmados
- [x] Rodapé com contato, navegação e aviso de imagens ilustrativas
- [x] CTA flutuante no mobile, que recua quando o orçamento aparece

## Movimento e interação

- [x] Entrada do hero orquestrada e título revelado por linha
- [x] Reveals com `IntersectionObserver`, escalonados
- [x] Botões magnéticos, brilho no CTA e ripple no clique
- [x] Tilt 3D nos cartões de serviço
- [x] Parallax discreto no hero (desktop)
- [x] Barra de progresso de leitura no header
- [x] Contador animado da nota
- [x] Mobile: menu em cascata, header que se recolhe, CTA que recua no formulário
- [x] `prefers-reduced-motion` desliga todo o movimento
- [x] Nenhum emoji — só ícones SVG próprios

## Mobile

- [x] Sem rolagem horizontal em 320, 360, 390, 430 e 768 px (teste automatizado)
- [x] Título do hero cabe inteiro em 320 px
- [x] CTAs empilhados abaixo de 480 px
- [x] Bancada em carrossel deslizável
- [x] Links do rodapé com 44 px
- [x] Safe-area do iOS respeitada no CTA flutuante

## Acessibilidade

- [x] `lang="pt-BR"`, um `<h1>`, landmarks e skip link
- [x] Formulário com `<label>`, `required`, `aria-live` e foco no campo faltante
- [x] Foco visível, alvos ≥ 44 px
- [x] FAQ em `details/summary` nativo
- [x] Axe sem violações em desktop e em 390 px
- [–] Teste manual com NVDA/VoiceOver

## Performance e SEO

- [x] Imagens em AVIF/WebP com srcset e dimensões explícitas
- [x] Fontes auto-hospedadas, sem terceiros
- [x] Mapa só carrega por clique
- [x] Title/description únicos, canonical, Open Graph, sitemap, robots
- [x] JSON-LD `LocalBusiness` com endereço, CEP, telefone e área de atendimento
- [x] JSON-LD sem horários e sem `aggregateRating`
- [–] Lighthouse mobile (não executado)
- [P] Domínio definitivo

## Código

- [x] TypeScript estrito, conteúdo em JSON
- [x] `check:publish` falha enquanto houver pendência bloqueante
- [x] Lint e typecheck sem erros
- [–] Commit/deploy (fora do escopo)
