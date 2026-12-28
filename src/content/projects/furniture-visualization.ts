import type { Project } from "../schemas";

/**
 * Casa Easier. The slug predates the name and is kept because it is permanent
 * (PROJECT_FRAMEWORK 1.2).
 *
 * Names the client and uses the client's demo images. Clearance was declared by
 * PXTO on 2026-12-24 and is recorded in the editorial record below.
 *
 * Blocks omitted on purpose:
 *   challenge - not documented by PXTO
 *   results   - no result is documented or cleared (PRD 20)
 *
 * Editorial record: docs/projects/furniture-visualization.md
 */
export const furnitureVisualization: Project = {
  slug: "furniture-visualization",
  title: "Casa Easier",
  category: "Simulação de ambientes / Geração de imagens",
  solutions: ["software"],
  summary:
    "Antes de comprar, a pessoa vê o móvel dentro da foto da própria sala.",

  context:
    "A Casa Easier é uma loja de móveis. O produto foi feito para a equipe comercial dela.",
  problem:
    "Permitir que usuários visualizem de maneira mais concreta como determinado móvel pode se encaixar em um ambiente. Ver o produto isolado e imaginar o produto no lugar são coisas diferentes.",
  solution:
    "Uma aplicação web simples, com inteligência artificial, que parte de duas imagens, a foto do ambiente e a foto do móvel, e gera uma terceira: o móvel aplicado naquele espaço.",
  process:
    "A equipe comercial sobe a foto do ambiente e a foto do móvel. O sistema trata as duas e gera a imagem com o móvel no lugar.",

  technologies: [
    "Desenvolvimento de aplicações web",
    "Inteligência artificial",
    "Processamento de imagens",
    "Geração de imagens",
  ],

  coverImage: {
    src: "/images/projects/furniture-visualization/cover.avif",
    alt: "A mesma sala antes e depois da simulação: o sofá cinza da foto original dá lugar a um sofá vermelho gerado por IA.",
    width: 1080,
    height: 686,
  },
  comparison: {
    before: {
      src: "/images/projects/furniture-visualization/comparacao-antes.avif",
      alt: "Foto original: sala com um sofá bege.",
      caption: "a foto original",
      width: 1080,
      height: 496,
    },
    after: {
      src: "/images/projects/furniture-visualization/comparacao-depois.avif",
      alt: "Simulação: a mesma sala com um sofá cinza.",
      caption: "a simulação gerada por IA",
      width: 1080,
      height: 496,
    },
  },
  gallery: [
    {
      src: "/images/projects/furniture-visualization/rack.avif",
      alt: "Sala com o rack da foto original e, abaixo, a simulação com um rack de portas ripadas.",
      width: 1016,
      height: 1016,
    },
  ],
  video: {
    src: "/images/projects/furniture-visualization/apresentacao.mp4",
    description:
      "Vídeo narrado, de 42 segundos, com legendas: o que a PXTO desenvolveu para a Casa Easier e como funciona.",
    poster: {
      src: "/images/projects/furniture-visualization/apresentacao-poster.avif",
      alt: "Capa do vídeo: a mesma sala dividida ao meio, com a foto original de um sofá bege e a simulação com um sofá cinza.",
      width: 720,
      height: 1280,
    },
    captions: { src: "/images/projects/furniture-visualization/apresentacao.vtt" },
  },

  published: true,
  featured: true,
  // Ordered after the integration case, so the portfolio does not open with two
  // AI projects (POSITIONING 15.1).
  order: 2,
};
