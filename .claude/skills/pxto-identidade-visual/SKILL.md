---
name: pxto-identidade-visual
description: Aplica a identidade visual da PXTO (cores, tipografia, logo, raios, espaçamento, movimento, tom de voz) em qualquer projeto novo ou existente da PXTO, seja site, app, ferramenta interna, landing page, e-mail, imagem de compartilhamento, canvas ou vídeo. Use quando o usuário pedir para "aplicar a identidade da PXTO", "usar a marca da PXTO", "deixar com a cara da PXTO", "seguir o design da PXTO", ou quando começar a interface de qualquer projeto da PXTO. Traz tokens prontos em CSS e Tailwind v4, o logo em SVG e as regras do que é proibido.
---

# Identidade visual da PXTO

A fonte da verdade é o repositório `masterlabsia/pxto-website`:
`src/styles/globals.css` (valores) e `docs/design-system/DESIGN_SYSTEM.md` (regras).
Esta skill é a versão portátil disso. **Se algo aqui divergir do site, o site vence**
e esta skill precisa ser atualizada no mesmo PR que mudou o site.

As regras do projeto onde você está trabalhando (o CLAUDE.md dele) continuam valendo.
Esta skill decide aparência. Ela não autoriza funcionalidade nova, dependência nova
nem mudança de copy aprovada.

## Como aplicar, em 4 passos

1. **Leia a interface atual** do projeto antes de mudar algo: onde ficam as cores,
   a fonte, os botões e os campos. Mude a camada de tokens primeiro, não cada tela.
2. **Copie os assets** desta skill para o projeto:
   - `assets/tokens.css`: variáveis `--pxto-*`, temas claro e escuro, base, foco e
     reduced-motion. Serve para qualquer stack.
   - `assets/tailwind-theme.css`: só em projeto com Tailwind v4, importado depois do
     `tokens.css`. Gera as mesmas classes do site (`bg-ground`, `text-ink`...).
   - `assets/logo.svg`: o wordmark. Letras em `currentColor`, "x" em verde da marca.
3. **Carregue as fontes do próprio domínio**: Manrope (400, 500, 300 nos títulos) e
   JetBrains Mono (500). Em Next.js use `next/font/google`. Fora dele, baixe os
   `woff2` e sirva com `font-display: swap`. Nunca um `<link>` para o Google Fonts.
4. **Passe pelo checklist** no fim deste arquivo antes de dizer que terminou.

Receitas de componentes (botão, campo, contêiner, navbar, cartão, luz do mouse) e o
caso de canvas, vídeo e imagem estão em [reference.md](reference.md). Leia quando for
construir um desses.

## O essencial

### Cor: quase monocromática, e o acento é a tinta

| Token | Claro | Escuro | Uso |
| --- | --- | --- | --- |
| `ground` | `#FFFFFF` | `#141313` | Fundo da página |
| `ground-subtle` | `#F3F3F4` | `#1C1B1B` | Contêiner de seção, faixa alternada |
| `surface` | `#FFFFFF` | `#201F1F` | Painel, input, modal |
| `ink` | `#1A1C1C` | `#E5E2E1` | Texto principal |
| `ink-secondary` | `#5E5E5E` | `#C7C6C6` | Legenda, ajuda, metadado |
| `ink-disabled` | `#848484` | `#6B6B6B` | Desabilitado |
| `rule` | `#E5E5E5` | `#333232` | Borda e divisória |
| `rule-strong` | `#C6C6C6` | `#444748` | Borda de input, hover de cartão |
| `accent` | `#000000` | `#FFFFFF` | Botão primário, link, foco |
| `accent-contrast` | `#FFFFFF` | `#141313` | Texto sobre o acento |
| `success` / `danger` | `#1A7F4B` / `#B42318` | `#4ADE80` / `#FF6B5E` | **Só estado de formulário** |
| `glow` | `#6366F1` | `#6366F1` | Só a luz do mouse. Atmosfera, nunca clicável |

- **O acento é a própria tinta**: botão primário preto no claro, branco no escuro. A
  hierarquia vem de peso e contraste, não de matiz. Não invente uma cor de marca.
- **Verde `#308459` existe só no "x" do logo.** Não vira botão, link, ícone nem fundo.
- **Tema escuro primeiro**, mas os dois temas existem e são testados. Um tema por tela:
  nenhuma seção inverte o tema no meio da página.
- **Componentes leem tokens, nunca hex.** `#333` ou `text-[#333]` no código é defeito.

### Tipografia: uma família e a mono dela

- **Manrope** para tudo. Títulos em **peso 300 (light)**, texto em 400, rótulos e
  botões em 500. Ênfase por peso ou itálico da mesma família.
- **JetBrains Mono** só para rótulo utilitário real: `text-2xs`, MAIÚSCULAS,
  `ink-secondary` (legenda de figura, tag de capacidade, metadado). Não é enfeite.
- **Sem serifa. Sem segunda família.** Inter, Fraunces e Instrument Serif estão fora.
- Escala (px): 11, 12, 14, **16 corpo**, 18, 20, 24, 30, 38, 48, 56, 72. Títulos de
  seção vão até 56 (`text-6xl`). **72 é só a headline do Hero.** Nada fora da escala.
- Corpo com 60 a 72 caracteres por linha (`max-width: 68ch`). Um `h1` por tela.
  Maiúsculas só em rótulo utilitário. Números alinhados em coluna usam
  `font-variant-numeric: tabular-nums`.

### Forma, espaço e profundidade

- **Botão é pílula.** **Contêiner de seção tem 20px.** Input 4px, cartão pequeno 8px,
  modal 12px. Dentro de um contêiner, listas e colunas ficam retas e separadas por
  régua. Nunca dois raios diferentes no mesmo componente.
- **Espaço em múltiplos de 4px**, sempre da escala: 4, 8, 12, 16, 20, 24, 32, 40, 48,
  64, 80, 96, 128. Seção: 64 no mobile, 80 no tablet, 96 no desktop.
- **Profundidade por borda e troca de fundo, não por sombra.** Existe uma sombra só
  (`--pxto-shadow-overlay`) e ela é de modal e popover.
- Grid de 12 colunas no desktop, 6 no tablet, 1 no mobile. CSS Grid, nunca
  `calc(33% - 1rem)`. Composição alinhada à esquerda: centralizar é exceção.

### Efeitos: quase nenhum, e só estes

Gradiente, vidro e brilho são **proibidos** como superfície, acento ou hover.
As únicas exceções aprovadas são três:

1. **Botão secundário de vidro**: tinta a 10%, borda tinta a 20%, `backdrop-filter: blur(12px)`.
2. **Navbar** com fundo a 80% do `ground` e desfoque.
3. **Luz do mouse** (`GlowField`): três círculos índigo desfocados dentro de um
   contêiner arredondado, atrás do conteúdo. Metade da força no tema claro.

Fora disso: sem sombra colorida, sem neon, sem degradê de fundo, sem cara de
"startup de IA", cyberpunk, agência criativa ou template de SaaS.

### Movimento: com função ou não existe

- Feedback de estado em **120 a 180ms**, `cubic-bezier(0.16, 1, 0.3, 1)`.
- Anime só `opacity`, `transform`/`translate`/`scale`, cores e `stroke-dashoffset`.
  Nunca `width`, `height`, `top`, `left`.
- Clique: `translate-y: 1px` ou `scale(0.98)`, não um flash de cor.
- Revelação de entrada em CSS (`animation-timeline: view()`, 16px e opacidade). Sem
  `addEventListener('scroll')`, sem scroll hijack, sem loop perpétuo, sem typewriter.
- **`prefers-reduced-motion` desliga tudo** e o estado sem animação é o estado final.

### Imagem e ícone

- **Só imagem real.** Nada de banco de imagem no lugar de trabalho, mockup gerado,
  dashboard falso feito de `div`, terminal de mentira ou ilustração SVG feita à mão.
  Sem imagem real, a seção fica sem imagem. Nunca um placeholder.
- Legenda abaixo da imagem, nunca por cima. Texto sobre foto exige véu
  (`--pxto-scrim`, 72%) e corpo em `ink`, nunca `ink-secondary`.
- Ícones: **Heroicons 24/outline**, traço 1.5, tamanhos 16, 20 ou 24, `aria-hidden`
  ao lado de texto. Só em estado de formulário, navegação e link externo. Sem ícone
  ao lado de cada título, sem grade de ícones, **sem emoji**.

### Logo

- Wordmark "pxto" horizontal, proporção 2,24:1. **Dimensione pela altura** (28px no
  mobile, 32px na navbar desktop, 36px no rodapé), largura automática.
- Letras em `currentColor` (seguem o tema), "x" em `#308459`. Não recolorir, contornar,
  sombrear, rotacionar, distorcer, nem escrever "PXTO" em texto ao lado.
- Legível a partir de 28px de altura. Abaixo disso, use o ícone (o "x").

### Texto e voz

- **Nunca travessão (U+2014) nem meia-risca (U+2013)** em nada que alguém leia: interface, alt,
  legenda, mensagem de erro, commit. Use ponto, vírgula, dois-pontos ou parênteses.
- A empresa fala, nunca uma pessoa: "A PXTO faz", nunca "Eu faço".
- Claro, direto, técnico sem exagero. Proibido: "revolucionário", "disruptivo",
  "inovador", "líder", "referência", "a melhor solução", "de ponta", "end-to-end",
  "transformação digital" vazia, superlativo sem prova.
- **Nunca invente fato**: cliente, número, depoimento, prêmio, logo de parceiro,
  métrica. Sem espaço de prova social (parede de logos, contador, depoimento).
- Interface em `pt-BR`. Seção sem conteúdo é removida, não preenchida.

### Acessibilidade (WCAG 2.2 AA)

- Contraste: texto 4,5:1, texto grande e bordas de controle 3:1. Placeholder também.
- Foco visível em tudo: contorno 2px na cor do acento, afastado 2px.
- Alvo de toque de 44px em controles principais. Rótulo visível em todo campo:
  placeholder não é rótulo. Erro em texto, ligado por `aria-describedby`.
- Altura de tela cheia com `100dvh`, nunca `100vh`. Sem rolagem horizontal em 320px.

## O que ainda está em aberto na marca

Não decida isso sozinho, pergunte ao responsável:

- **Cor de marca**: o logo é verde `#308459`, o ícone é turquesa `#009D88` e o site não
  usa cor de acento. Até a decisão, o acento é a tinta e o verde fica só no logo.
- **Fonte da marca**: o logo foi desenhado em Aeonik Medium. O site usa Manrope.
- Paleta e fontes estão em uso, mas **sem aprovação formal de marca**.

## Checklist antes de entregar

- [ ] Nenhum hex, tamanho ou espaçamento solto no código da interface: só tokens.
- [ ] Os dois temas funcionam e foram vistos. Nenhuma seção inverte o tema.
- [ ] Um botão primário por tela. Botão em pílula, contêiner de seção em 20px.
- [ ] Títulos em Manrope 300, sem serifa, sem segunda família, dentro da escala.
- [ ] Nenhum gradiente, vidro, brilho ou sombra fora das exceções.
- [ ] Nenhuma imagem falsa, emoji, ícone decorativo ou número inventado.
- [ ] Zero travessão e meia-risca no texto visível
      (`grep -rnP '\x{2014}|\x{2013}'` nos arquivos de interface).
- [ ] Foco visível, contraste AA nos dois temas, alvos de 44px, rótulos visíveis.
- [ ] Com `prefers-reduced-motion: reduce`, nada se move e tudo aparece.
- [ ] Testado em 320px, tablet e desktop. Sem rolagem horizontal.
