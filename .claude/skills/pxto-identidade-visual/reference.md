# Receitas da identidade PXTO

Cada receita vem em CSS puro (com as variáveis de `assets/tokens.css`) e, quando
ajuda, em classes do Tailwind v4 (com `assets/tailwind-theme.css`). Os valores
são os do pxto-website (`src/components/ui/`).

## Botão

Pílula, rótulo em peso 500, uma linha no desktop, um a três palavras no primário.
**Um primário por tela.** Dois tamanhos: `md` 40px e `lg` 48px.

| Variante | Visual |
| --- | --- |
| `primary` | Fundo `accent`, texto `accent-contrast`, hover `accent-hover` |
| `secondary` | Vidro: fundo tinta a 10%, borda tinta a 20%, desfoque 12px, hover tinta a 20% |
| `ghost` | Só texto `ink`, hover fundo `ground-subtle` |

```css
.pxto-btn {
  display: inline-flex; align-items: center; justify-content: center;
  min-height: 2.5rem; padding-inline: 1rem;
  border: 0; border-radius: var(--pxto-radius-pill);
  font: 500 var(--pxto-text-sm)/1 var(--pxto-font-sans);
  white-space: nowrap; cursor: pointer; text-decoration: none;
  transition: background-color var(--pxto-duration-fast) var(--pxto-ease-out);
}
.pxto-btn:active { translate: 0 1px; }
.pxto-btn:disabled { pointer-events: none; color: var(--pxto-ink-disabled); }
.pxto-btn--lg { min-height: 3rem; padding-inline: 2rem; font-size: var(--pxto-text-base); }
.pxto-btn--primary { background: var(--pxto-accent); color: var(--pxto-accent-contrast); }
.pxto-btn--primary:hover { background: var(--pxto-accent-hover); }
.pxto-btn--secondary {
  color: var(--pxto-ink);
  background: color-mix(in srgb, var(--pxto-ink) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--pxto-ink) 20%, transparent);
  backdrop-filter: blur(12px);
}
.pxto-btn--secondary:hover { background: color-mix(in srgb, var(--pxto-ink) 20%, transparent); }
.pxto-btn--ghost { background: transparent; color: var(--pxto-ink); }
.pxto-btn--ghost:hover { background: var(--pxto-ground-subtle); }
```

Tailwind: `inline-flex items-center justify-center rounded-full font-medium
transition-colors duration-fast ease-out active:translate-y-px` mais
`bg-accent text-accent-contrast hover:bg-accent-hover` (primário) ou
`border border-ink/20 bg-ink/10 text-ink backdrop-blur-md hover:bg-ink/20` (secundário).
Tamanhos: `h-10 px-4 text-sm` e `min-h-12 px-8 text-base`.

No mobile, o botão ocupa a largura toda quando é a única ação do bloco. Nunca ao
lado de outro botão.

## Campo de formulário

Rótulo visível acima (14px, peso 500), controle, ajuda e erro abaixo (12px).

```css
.pxto-field { display: grid; gap: calc(var(--pxto-space) * 2); }
.pxto-field label { font-size: var(--pxto-text-sm); font-weight: 500; }
.pxto-input {
  min-height: 2.75rem; padding: calc(var(--pxto-space) * 3);
  background: var(--pxto-surface); color: var(--pxto-ink);
  border: 1px solid var(--pxto-rule-strong); border-radius: var(--pxto-radius-sm);
  font: 400 1rem/1.4 var(--pxto-font-sans); /* 16px evita zoom no iPhone */
}
.pxto-input::placeholder { color: var(--pxto-ink-secondary); }
.pxto-input[aria-invalid="true"] { border-color: var(--pxto-danger); }
.pxto-help { font-size: var(--pxto-text-xs); color: var(--pxto-ink-secondary); }
.pxto-error { font-size: var(--pxto-text-xs); color: var(--pxto-danger); }
```

Campo obrigatório: `(obrigatório)` em `ink-secondary` depois do rótulo. Erro em texto,
com `aria-invalid` e `aria-describedby`, nunca só a borda vermelha. Região de status
com `aria-live="polite"`. Validar ao sair do campo e ao enviar, não a cada tecla.

## Contêiner de seção

O bloco arredondado que dá o ritmo das páginas: Hero, CTA, rodapé.

```css
.pxto-section-box {
  margin: calc(var(--pxto-space) * 5) calc(var(--pxto-space) * 4);
  padding-block: calc(var(--pxto-space) * 24);
  background: var(--pxto-ground-subtle);
  border: 1px solid var(--pxto-rule);
  border-radius: var(--pxto-radius-xl);
  overflow: hidden; position: relative; isolation: isolate;
}
.pxto-container {
  width: 100%; max-width: var(--pxto-container-wide); margin-inline: auto;
  padding-inline: calc(var(--pxto-space) * 4);
}
@media (min-width: 48rem) { .pxto-container { padding-inline: calc(var(--pxto-space) * 6); } }
@media (min-width: 64rem) { .pxto-container { padding-inline: calc(var(--pxto-space) * 8); } }
```

Tailwind: `rounded-xl border border-rule bg-ground-subtle overflow-hidden` dentro de
`px-4 py-5 md:px-5`, e `mx-auto w-full max-w-wide px-4 md:px-6 lg:px-8` por dentro.

Divisória entre itens de lista: `border-top: 1px solid var(--pxto-rule)`. Régua só
separa conteúdo real, nunca é enfeite.

## Títulos

| Papel | Mobile | Desktop | Peso |
| --- | --- | --- | --- |
| Headline do Hero | 38px | 72px | 300 |
| Título de página (`h1`) | 38px | 48px | 300 |
| Título de seção (`h2`) | 30px | 38px (56 em destaque) | 300 |
| Subtítulo (`h3`) | 20px | 24px | 400 |
| Título de cartão | 18px | 18px | 500 |

Use `text-wrap: balance` nos títulos. Sem "eyebrow" (rótulo pequeno acima do título)
em toda seção: no máximo um a cada três, de preferência nenhum. Nunca `01 / 02`
como enfeite de seção.

## Cartão

Só quando elevação significa hierarquia real. Senão, agrupe com espaço ou régua.

```css
.pxto-card {
  padding: calc(var(--pxto-space) * 6);
  background: var(--pxto-surface);
  border: 1px solid var(--pxto-rule); border-radius: var(--pxto-radius-md);
  transition: border-color var(--pxto-duration-fast) var(--pxto-ease-out);
}
.pxto-card:hover { border-color: var(--pxto-rule-strong); } /* nunca sombra */
```

## Rótulo utilitário (mono)

```css
.pxto-label {
  font: 500 var(--pxto-text-2xs)/var(--pxto-text-2xs-lh) var(--pxto-font-mono);
  letter-spacing: var(--pxto-text-2xs-ls);
  text-transform: uppercase; color: var(--pxto-ink-secondary);
}
```

Tailwind: `font-mono text-2xs uppercase text-ink-secondary`.

## Navbar

Logo à esquerda, até cinco links e o botão primário à direita. Altura 64px no
mobile, 72px no desktop. Fixa no topo (`position: sticky`), fundo `ground` a 80% com
`backdrop-filter: blur(12px)` e régua embaixo. Abaixo de 1024px vira menu com o
texto "Menu" e "Fechar" (não hambúrguer), e o botão primário continua visível sem
abrir o menu. Link da página atual com `aria-current="page"`.

## Luz do mouse (GlowField)

A única ocorrência de brilho permitida. Use em contêiner arredondado de destaque
(Hero, CTA), nunca em todo lugar.

- Três círculos `#6366F1`, tamanhos 520, 320 e 150px, desfoque 90, 70 e 38px,
  opacidade `0.34`, `0.24` e `0.42` vezes `--pxto-glow-strength` (0.5 no claro).
- Cada um segue o ponteiro com inércia diferente (0.06, 0.11, 0.2), só por
  `transform: translate3d`, num laço `requestAnimationFrame` que dorme quando para.
- Camada `position: absolute; inset: 0; pointer-events: none; z-index: 0`,
  `aria-hidden`. O conteúdo fica em `z-index: 1`.
- Sem ponteiro fino (`pointer: fine`) ou com reduced-motion, a luz fica parada.
- Fora do Hero, use escala 0.6 e intensidade 0.6 para o texto passar em AA.

Implementação de referência: `src/components/ui/GlowField.tsx` no pxto-website.

## Canvas, vídeo, imagem de compartilhamento

Quando a saída não é HTML (canvas 2D, vídeo gerado no navegador, imagem OG, story):

- **Fundo `#141313`** (escuro é o padrão da marca nesses formatos). Sem degradê de
  fundo, sem estrelas, sem textura.
- Texto principal `#E5E2E1`, secundário `#C7C6C6`. Números e destaques ganham
  peso, não cor. O índigo `#6366F1` pode aparecer como luz suave desfocada atrás do
  conteúdo, nunca em texto ou traço.
- Desenhe texto com `ctx.font = "300 72px Manrope, system-ui, sans-serif"` só
  depois de `await document.fonts.load("300 72px Manrope")`, senão o primeiro quadro
  sai na fonte do sistema.
- Assinatura: o `logo.svg` desenhado com `drawImage` a partir de um `Image`, com a
  cor das letras trocada para `#E5E2E1` no SVG antes de carregar (`currentColor` não
  existe dentro do canvas). O "x" continua `#308459`.
- Margens em múltiplos de 4. Em 1080x1920 (9:16), mantenha texto fora dos 250px de
  cima e de baixo, onde a interface do Instagram e do TikTok cobre.

## E-mail

Clientes de e-mail não leem variável CSS. Use os hex do tema claro direto no
`style`, Manrope com fallback `Arial, sans-serif`, botão primário preto com texto
branco e `border-radius: 9999px`, logo em PNG com o "x" verde e as letras `#1A1C1C`.
