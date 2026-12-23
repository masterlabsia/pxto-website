import type { Project } from "../schemas";

/**
 * Projeto da própria PXTO, sem cliente. Disclosure nível A, Named
 * (PROJECT_FRAMEWORK 15.2): não há terceiro a proteger.
 *
 * O card leva a /projetos/meu-giro, que é o próprio app: o netlify.toml serve
 * public/projetos/meu-giro/index.html nessa rota antes do Next (SITEMAP 1.3).
 * Por isso a página de case deste registro não aparece para o visitante, e os
 * blocos abaixo existem para cumprir o mínimo do schema (FRAMEWORK 1.4) e para
 * o dia em que o app tiver uma página de case própria.
 *
 * Deliberadamente ausente: qualquer número de uso. Não existe métrica medida
 * nem autorizada (PRD 20, PRD 53).
 *
 * Registro editorial: docs/projects/meu-giro.md
 */
export const meuGiro: Project = {
  slug: "meu-giro",
  title: "Meu giro",
  category: "Aplicação web / Vídeo no navegador",
  solutions: ["software"],
  summary:
    "Um app no navegador que transforma as cidades visitadas no ano em um vídeo vertical do avião percorrendo o globo, pronto para postar.",

  context:
    "Um projeto da própria PXTO, aberto a qualquer pessoa, sem cadastro.",

  problem:
    "Montar um vídeo com o trajeto das viagens do ano, cidade por cidade, dá trabalho em um editor de vídeo.",

  solution:
    "Uma página só, que roda inteira no navegador. A pessoa adiciona as cidades na ordem da viagem, vê o avião percorrer o globo e grava o vídeo 9:16 no próprio aparelho. Não há cadastro nem servidor: as cidades ficam só no aparelho de quem usa.",

  process:
    "O globo é desenhado quadro a quadro. A câmera se aproxima de cada cidade e se afasta nos trechos longos, e cada trecho mostra a distância percorrida. O navegador grava a animação em vídeo e oferece baixar ou compartilhar.",

  // Categorias de capacidade, confirmadas pela PXTO no briefing do projeto.
  technologies: [
    "Aplicação web estática",
    "Projeção de mapas no navegador",
    "Animação em canvas",
    "Gravação de vídeo no navegador",
  ],

  coverImage: {
    src: "/images/projects/meu-giro/cover.avif",
    alt: "Três quadros do vídeo gerado pelo app: o avião saindo do Rio de Janeiro, chegando a Paris e o resumo do ano no globo.",
    width: 1600,
    height: 1200,
    pending: false,
  },

  published: true,
  featured: false,
  order: 4,
};
