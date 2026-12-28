---
name: novo-projeto
description: Publica um projeto novo no portfólio do site da PXTO (card em /projetos e página /projetos/slug), do levantamento no repositório de origem até o PR. Use quando o usuário pedir para colocar, adicionar ou publicar um projeto, case ou portfólio no site, trocar capa ou vídeo de um projeto, ou tirar um projeto das listagens.
---

# Novo projeto no portfólio

Um projeto é um arquivo de conteúdo mais mídia. Se parecer que falta rota, componente ou
layout, pare e releia `docs/projects/PROJECT_FRAMEWORK.md` §21. O `CLAUDE.md` vence esta skill.

Modelo completo e recente: `src/content/projects/apago.ts` e `docs/projects/apago.md`.

## 1. Levantar os fatos

Leia o repositório de origem: código, testes, docs e histórico de execuções. **O README pode
estar velho:** confira o que de fato rodou antes de escrever que funciona. Procure também
vídeos e telas já gravados.

Nunca abra o que não precisa (`.env`, credenciais) nem copie dado pessoal para este
repositório, que é público.

## 2. Perguntar só o que o código não responde

Numa mensagem só, com uma recomendação para cada item:

- É projeto próprio ou de cliente? Se for de cliente, há autorização escrita para citar o nome?
- Pode publicar um resultado? Sugira a frase, sem números.
- Há terceiros envolvidos (site, marca, ferramenta)? O padrão é não nomear.

Não espere a resposta para montar a prévia: omita o bloco sem confirmação e siga.

## 3. Criar o conteúdo

Trabalhe numa branch `feature/case-<slug>` a partir de `origin/main`.

| Arquivo | O que fazer |
| --- | --- |
| `src/content/projects/<slug>.ts` | O registro, validado por `ProjectSchema` em `schemas.ts` |
| `src/content/projects/index.ts` | Importar e incluir em `all` |
| `docs/projects/<slug>.md` | Origem, permissões, mídia, checklist e assinatura |
| `docs/content/WEBSITE_COPY.md` | O card (7.2) e a seção com o mesmo texto da página |
| `docs/architecture/SITEMAP.md` | Linha em 1.1 e na árvore |
| `CLAUDE.md` §2 | Lista de projetos publicados |
| `scripts/audit-{functional,responsive,a11y,content,perf}.mjs` | A rota nova em cada lista |

Regras do texto:

- O resumo abre pelo problema e funciona sozinho no card.
- Problema é o que estava errado. Desafio é por que era difícil resolver.
- `technologies` são categorias de capacidade, e só as confirmadas.
- Sem travessão, sem número, sem primeira pessoa do singular, sem promessa.
- Bloco sem conteúdo é omitido.
- `solutions[0]` é a etiqueta do card. Prefira a capacidade real, nunca IA como identidade.

**Tirar das listagens sem apagar a página:** `unlisted: true`. A rota e o sitemap continuam.
**Tirar do ar:** `published: false`, e remover a rota das auditorias.

## 4. Capa e vídeo

Mídia em `public/images/projects/<slug>/`.

**Capa:** AVIF, 1600x1200. Mostra o trabalho real: tela, saída ou diagrama do fluxo real.
Nunca interface inventada nem foto de banco. O card corta em 16:10 e a página em 16:9, então
deixe o conteúdo nos 900px centrais de altura. Confira a leitura no tamanho do card.

**Vídeo** (campo `video`, opcional): gravação real, MP4 H.264 sem áudio, quadrado (720x720),
curto e com poster em AVIF. O player corta em quadrado, alinhado embaixo. A descrição vira
legenda visível: diga que é gravação, se há cortes e o que foi coberto.

    ffmpeg -i origem.mp4 -vf "crop=L:L:X:Y,fps=30,scale=720:720:flags=lanczos,setsar=1,format=yuv420p" \
      -an -map_metadata -1 -c:v libx264 -preset slow -crf 24 -movflags +faststart demonstracao.mp4

**Antes de usar qualquer imagem ou vídeo, olhe os quadros** (`fps=1,tile=6x4` gera uma folha),
com atenção ao primeiro e ao último segundo. Cubra ou corte: CPF, endereço, telefone,
protocolo, rosto, voz, conversas de terceiros, abas e notificações, e nomes não autorizados.
Reels para rede social raramente serve inteiro: aproveite só o trecho da ferramenta em uso.

## 5. Verificar

    .claude/skills/novo-projeto/scripts/verificar.sh

Faz tipos, lint, assets, build em `.next-audit` e as seis auditorias, e deixa a prévia em
http://localhost:7500. Não toca no servidor de desenvolvimento. Se a porta 7500 já estiver em
uso, ele para e avisa: encerre o servidor só se foi você quem o abriu.

Depois, veja por conta própria `/projetos` e a página, no claro, no escuro e no celular. Se
houver vídeo, dê play.

## 6. Aprovação e PR

1. Mostre os links da prévia, o que ficou de fora e as perguntas em aberto.
2. **Só o responsável libera um projeto.** Commit, push e PR só depois do aval dele.
3. Com o aval, preencha a assinatura em `docs/projects/<slug>.md` com a data.
4. Commit no padrão `feat: ...`, sem travessão e sem coautoria de IA, também no corpo do PR.
5. O PR leva descrição, objetivo, mudanças, telas e checklist. Nunca mescle.
