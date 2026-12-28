import type { Project } from "../schemas";

/**
 * PXTO's own project, with no client (stated by PXTO on 2026-12-24). Nothing
 * here claims an engagement. Cleared the same day; the cover is still pending.
 *
 * Editorial record: docs/projects/ai-interior-designer.md
 */
export const aiInteriorDesigner: Project = {
  slug: "ai-interior-designer",
  title: "AI Interior Designer",
  category: "AI / Computer Vision / Conversational Assistant",
  solutions: ["software"],
  summary:
    "A foto de um ambiente vira ponto de partida para decisões de design.",

  problem:
    "Transformar uma fotografia de um ambiente em um ponto de partida para decisões de design.",
  solution:
    "Um assistente que combina análise visual, inteligência artificial e interação conversacional para auxiliar na criação de um projeto.",

  technologies: [
    "Inteligência artificial",
    "Análise visual",
    "Interfaces conversacionais",
    "Desenvolvimento de assistentes",
    "Geração de recomendações",
  ],

  coverImage: {
    src: "/images/projects/ai-interior-designer/cover.avif",
    alt: "Interface do assistente analisando a fotografia de um ambiente.",
    width: 1600,
    height: 1200,
    pending: true,
  },

  published: true,
  featured: true,
  // Page kept, card hidden: PXTO decision of 2026-12-28.
  unlisted: true,
  order: 4,
};
