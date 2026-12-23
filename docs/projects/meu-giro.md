---
slug: meu-giro
title: Meu giro
category: Aplicação web / Vídeo no navegador
solutions: [Software]
published: true
featured: false
order: 4
---

# Meu giro

> **Registro editorial.** Só conteúdo liberado é copiado para
> `src/content/projects/meu-giro.ts` (PROJECT_FRAMEWORK 1.1).

## Origem do conteúdo

Escrito a partir do briefing da própria PXTO e do código do repositório
`masterlabsia/meu-giro`. Nada foi inferido de fora dele.

## Disclosure

**Nível: A, Named** (PROJECT_FRAMEWORK 15.2). É um projeto da própria PXTO, sem
cliente, então não há terceiro a nomear nem a proteger.

| Permissão | Concedida | Fonte | Data |
| --- | --- | --- | --- |
| Projeto pode ser associado à PXTO | **Sim** | Projeto da própria PXTO | 23/12/2026 |
| Problema e solução podem ser descritos | **Sim** | idem | 23/12/2026 |
| Imagens podem ser usadas | **Sim**, quadros reais do vídeo gerado pelo app, com cidades de exemplo | idem | 23/12/2026 |
| Capacidades confirmadas | **Sim**, do briefing: d3-geo, canvas 2D, MediaRecorder e esbuild, publicadas como categorias de capacidade | idem | 23/12/2026 |
| Resultado pode ser divulgado | **Não há** resultado medido. Nenhum número de uso | | |

## Onde o card leva

O card aponta para `/projetos/meu-giro`, que é o próprio app, servido por
`public/projetos/meu-giro/index.html` (SITEMAP 1.3). A página de case gerada pelo
`[slug]` fica escondida pela regra do `netlify.toml`. Os blocos de texto do
registro cumprem o mínimo do schema e ficam prontos para uma página de case própria.

## Capa

Três quadros reais do vídeo, renderizados pelo próprio app em 1600x1200 e
convertidos para AVIF (24 KB). Cidades de exemplo, nenhum dado de pessoa.

## Checklist de publicação (PROJECT_FRAMEWORK 20)

Preparado por IA, que não libera projeto (FRAMEWORK 20). A liberação é do
responsável, no PR que publica este registro.

- 20.1 Identificação: não se aplica, não há cliente.
- 20.2 Conteúdo: problema, solução, capacidades e imagens liberados. Sem resultado.
- 20.3 Confidencialidade: nenhum dado interno, comercial ou de pessoa. Nível A.
- 20.4 Framework: slug único, campos mínimos, `solutions` atribuído, título nomeia o
  projeto, resumo funciona sozinho no card, capa real com alt.
- 20.5 Narrativa: o texto abre pelo problema, não pela tecnologia.
- 20.6 Técnico: a rota resolve para o app; entra no sitemap pelo `published`.
- 20.7 Assinatura: **pendente**, no PR.
