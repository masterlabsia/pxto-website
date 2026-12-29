import type { Project } from "../schemas";

/**
 * Built for Play9, which owns the product. PXTO cleared naming the company on
 * 2026-12-29. The product's own name, colleagues and third-party tools stay out.
 *
 * Every screen comes from a test environment with fictional data.
 *
 * Blocks omitted on purpose:
 *   results - no result is documented or cleared (PRD 20)
 *
 * Editorial record: docs/projects/gestao-de-pessoas.md
 */
export const gestaoDePessoas: Project = {
  slug: "gestao-de-pessoas",
  title: "Gestão de pessoas",
  category: "Sistema interno / Processos",
  solutions: ["software"],
  summary:
    "Contratar uma pessoa parece uma tarefa só. São seis etapas, e depois ainda vêm folha, mudanças de cargo, benefícios e encerramento. Um sistema liga tudo isso em um cadastro só.",

  context:
    "A PXTO desenvolveu o sistema para a Play9, um grupo de empresas. Ele acompanha a vida de cada pessoa na empresa, da proposta ao encerramento do contrato.",
  problem:
    "O processo vivia entre uma planilha e uma ferramenta genérica de tarefas. Nenhuma das duas foi feita para ele. Só a contratação tem seis etapas, e depois dela ainda vêm a folha, as mudanças de cargo, os benefícios e o encerramento.",
  challenge:
    "As partes dependem umas das outras: o que muda no contrato de uma pessoa precisa chegar na folha. E os dados são sensíveis, então não basta reunir tudo em uma tela. Cada perfil só pode ver o que precisa.",
  solution:
    "Um sistema desenhado a partir do processo, com um cadastro único da pessoa no centro. Contratação, vagas, folha, mudanças de cargo, benefícios e encerramento usam esse mesmo cadastro. O CPF aparece mascarado, e quem revela o número fica registrado.",
  process:
    "A pessoa recebe um link, vê a proposta, aceita e envia os dados. A contratação segue por seis etapas, dos documentos até os acessos, cada uma com responsável e prazo. Depois disso, a ficha guarda o histórico, a mudança de cargo passa por aprovação, a folha é conferida e fechada todo mês, e o encerramento traz um cálculo sugerido. Os painéis avisam o que precisa de atenção.",

  technologies: [
    "Desenvolvimento de software sob medida",
    "Modelagem de processo",
    "Controle de acesso por perfil",
    "Registro de atividades",
  ],

  coverImage: {
    src: "/images/projects/gestao-de-pessoas/cover.avif",
    alt: "Quadro de contratação do sistema, com dados fictícios: cada cartão é uma pessoa, nas colunas Documentos, Validação e Contrato.",
    width: 1600,
    height: 1200,
  },

  video: {
    src: "/images/projects/gestao-de-pessoas/apresentacao.mp4",
    description:
      "Vídeo narrado, de 1 minuto e 40 segundos, com legendas: o processo inteiro, em telas de um ambiente de teste com dados fictícios.",
    poster: {
      src: "/images/projects/gestao-de-pessoas/apresentacao-poster.avif",
      alt: "Capa do vídeo: Um sistema, o processo inteiro, acima do quadro de contratação com dados fictícios.",
      width: 720,
      height: 1280,
    },
    captions: { src: "/images/projects/gestao-de-pessoas/apresentacao.vtt" },
  },

  published: true,
  featured: true,
  // Opens the listing: a process case, not an AI one (POSITIONING 15.1).
  order: 0,
};
