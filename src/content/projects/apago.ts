import type { Project } from "../schemas";

/**
 * Written from the project's own repository (code and run history), not
 * inferred. The power company is a third party, not a client, and is not named:
 * naming it could read as an endorsement.
 *
 * PXTO's own project, with no client. The result below was cleared by PXTO on
 * 2026-12-28 and carries no figure on purpose (PRD 20).
 *
 * Editorial record: docs/projects/apago.md
 */
export const apago: Project = {
  slug: "apago",
  title: "Apagô",
  category: "Bot no Telegram / Robô de navegador",
  solutions: ["automacao"],
  summary:
    "Faltou luz: a pessoa avisa pelo Telegram, e um robô abre o chamado no site da distribuidora e devolve o protocolo.",

  context:
    "Um projeto da própria PXTO, criado para registrar quedas de luz sem preencher o formulário à mão a cada vez.",
  problem:
    "Registrar uma falta de luz pelo site da distribuidora pede CPF, CEP, escolha da instalação, ponto de referência, telefone e descrição. São várias etapas, preenchidas justamente quando a casa está sem energia. E, sem anotar, ninguém sabe depois quantas quedas houve nem quanto tempo duraram.",
  challenge:
    "O formulário foi feito para uma pessoa, não para outro sistema. Os campos aparecem aos poucos, e alguns só aceitam o valor depois que a digitação termina. Um erro ali tem consequência: pode abrir um chamado repetido, ou deixar alguém contando com um chamado que não existe.",
  solution:
    "Um bot no Telegram para a pessoa e um robô de navegador para o formulário. O bot pergunta se falta luz só no imóvel ou na rua toda, e nada é enviado antes dessa resposta. Só pode haver uma queda aberta por vez, o que evita chamado repetido. Quando o robô não consegue confirmar o protocolo, ele avisa e pede para conferir antes de abrir outro.",
  process:
    "A pessoa toca em Caiu e responde à pergunta. O horário fica registrado, e o robô abre o site da distribuidora, preenche o formulário e registra o chamado. A imagem da tela e o número do protocolo voltam para a mesma conversa. Quando a luz volta, outro toque encerra a queda. O relatório do mês soma as quedas e o tempo sem luz.",

  results:
    "O robô já registrou chamados no site da distribuidora e trouxe o protocolo de volta para a conversa.",

  technologies: [
    "Automação de navegador",
    "Bot no Telegram",
    "Integração entre serviços",
    "Registro e relatório de ocorrências",
  ],

  coverImage: {
    src: "/images/projects/apago/cover.avif",
    alt: "Diagrama do fluxo: o aviso sai do Telegram, passa pelo registro da queda e pelo robô até o site da distribuidora, e o protocolo volta pelo mesmo caminho.",
    width: 1600,
    height: 1200,
  },

  video: {
    src: "/images/projects/apago/demonstracao.mp4",
    description:
      "Gravação de uma abertura real, sem som e com cortes na espera: o toque em Caiu, a pergunta, o protocolo recebido e o toque em Voltou. O número do protocolo foi coberto.",
    poster: {
      src: "/images/projects/apago/demonstracao-poster.avif",
      alt: "Conversa com o bot: a queda foi registrada e o protocolo chegou.",
      width: 720,
      height: 720,
    },
  },

  published: true,
  featured: true,
  order: 3,
};
