import type { Project } from "../schemas";

/**
 * Casa Easier. The slug predates the name and is kept because it is permanent
 * (PROJECT_FRAMEWORK 1.2).
 *
 * published: false. No route, no card, no sitemap entry until the
 * PROJECT_FRAMEWORK section 20 checklist is signed by a human. The copy names
 * the client and uses the client's demo images, so it needs written clearance.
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
    "A Casa Easier é uma loja que vende móveis pela internet e atende pelo WhatsApp.",
  problem:
    "Permitir que usuários visualizem de maneira mais concreta como determinado móvel pode se encaixar em um ambiente. Ver o produto isolado e imaginar o produto no lugar são coisas diferentes.",
  solution:
    "Um simulador com inteligência artificial que parte de duas imagens, a foto do ambiente e a foto do móvel, e gera uma terceira: o móvel aplicado naquele espaço.",
  process:
    "A pessoa envia a foto do ambiente pelo WhatsApp e escolhe um móvel do catálogo. A loja faz a simulação e devolve a imagem com o móvel no lugar. A decisão de compra vem depois.",

  technologies: [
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
    src: "/images/projects/furniture-visualization/demonstracao.mp4",
    description:
      "Vídeo sem som: uma parede vazia e, em seguida, a simulação com um aparador no mesmo lugar.",
    poster: {
      src: "/images/projects/furniture-visualization/demonstracao-poster.avif",
      alt: "Simulação com um aparador encostado na parede.",
      width: 720,
      height: 1280,
    },
  },

  published: false,
  featured: true,
  // Ordered after the integration case, so the portfolio does not open with two
  // AI projects (POSITIONING 15.1).
  order: 2,
};
