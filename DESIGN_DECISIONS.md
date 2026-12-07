# Decisões de design e técnica — Descalcell

## Direção visual

Referência: hero cinematográfico de vitrine premium — **foto em tela cheia, véu escuro,
título centralizado em duas linhas (a segunda em itálico), subtítulo curto e dois botões em
pílula**. Aplicado a uma assistência técnica: o clima é de precisão e cuidado, não de “loja de
eletrônicos com desconto”.

| Token | Valor | Uso |
|---|---|---|
| `--noite` | `#0B1116` | hero, seções escuras, rodapé |
| `--grafite` | `#121B23` | apoio em blocos escuros |
| `--gelo` | `#F2F5F8` | fundo do site |
| `--branco` | `#FFFFFF` | cartões e seções alternadas |
| `--azul` | `#2F6BFF` | acento gráfico, brilhos, bordas |
| `--azul-escuro` | `#1B4FD8` | **texto e CTA** (contraste AA) |
| `--ciano` | `#16C2CE` | acento sobre fundo escuro |
| `--tinta` | `#0F1720` | texto principal |
| `--tinta-suave` | `#4A5866` | texto secundário |

Contraste: `--azul-escuro` sobre gelo 6,1:1 e branco sobre ele 6,5:1. O `--azul` puro fica em
4,5:1 (limite), por isso é usado em bordas, ícones e gradientes — nunca em texto pequeno.

**Tipografia:** Instrument Serif (títulos, com itálico real para a segunda linha) + Inter
Variable (corpo e interface). Rótulos pequenos usam a fonte monoespaçada do sistema como
assinatura “técnica”. Duas famílias web, auto-hospedadas — nenhuma requisição ao Google Fonts.

**Ícones:** conjunto próprio em SVG de traço (`src/components/Icone.astro`), sem emojis e sem
biblioteca externa.

## Layout

- Hero ocupa a viewport (`min-height: 94svh`) com header fixo e transparente por cima.
- Ao rolar 24 px, o header vira sólido (fundo gelo, texto escuro) — a troca é animada.
- Seções alternam gelo / branco / noite para dar ritmo sem precisar de divisores gráficos.
- No celular: CTAs empilhados, galeria da bancada em carrossel, horários como lista tabular.

## Movimento

Mesma disciplina do restante da agência: movimento reativo, sem loop decorativo.

- Entrada do hero: rótulo → linha 1 (clip-path) → linha 2 (clip-path, 170 ms) → subtítulo
  (330 ms) → botões (450 ms) → selos (570 ms).
- Reveals com `IntersectionObserver`, escalonados por `--reveal-delay`.
- Botões magnéticos (desktop) + brilho no CTA principal + ripple no clique.
- Tilt 3D de até 5° nos cartões de serviço.
- Header com barra de progresso de leitura e recolhimento ao descer no celular.
- CTA flutuante entra após o hero e recua quando o formulário de orçamento está na tela.
- `prefers-reduced-motion` desliga animações, parallax, contador e scroll suave.

## Conteúdo

- Só entram os três serviços confirmados (celulares, tablets, diagnóstico). Nada de “troca de
  tela”, “bateria” ou “placa” como serviço, porque isso não foi confirmado.
- Horário exibido com ressalva explícita (“informado em diretório público, confirme pelo
  telefone”) e fora do JSON-LD.
- Nota do Google aparece como número agregado com fonte; nenhum comentário copiado e nenhuma
  crítica mencionada.
- Garantia, prazos, preços e celulares usados ficaram como pendência, fora da página.
- Imagens ilustrativas sempre legendadas; nenhuma finge ser foto da loja.

## Por que não usar…

- **Framework de UI:** uma página com formulário e abas não precisa de React.
- **GSAP/Lenis:** peso sem ganho; CSS + 5 KB de JS resolvem.
- **Google Fonts/CDN:** latência e LGPD; Fontsource entrega local.
