/* Artigos do blog (/blog). Para publicar um novo, acrescente um item no começo da lista:
 * a página, o sitemap e os cartões são criados sozinhos. Imagem: arquivo em src/assets/ilustra.
 * REVISÃO TÉCNICA: peça conferência ao time técnico antes de divulgar. Sempre cite a fonte oficial. */
export type Artigo = {
  slug: string;
  titulo: string;
  resumo: string;
  data: string; // AAAA-MM-DD
  tema: string;
  imagem: string;
  imagemAlt: string;
  /** Serviço ligado ao assunto (id em serviceTabs), usado no convite do fim */
  servico: string;
  partes: readonly { titulo: string; textos: readonly string[]; lista?: readonly string[] }[];
  fontes: readonly { nome: string; url: string }[];
};

const NRS =
  "https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes";

export const ARTIGOS: readonly Artigo[] = [
  {
    slug: "fim-da-escala-6x1-o-que-o-rh-precisa-fazer",
    titulo: "Fim da escala 6x1: o que o RH precisa fazer até 15 de janeiro",
    resumo:
      "A jornada mudou em 16 de dezembro de 2026. Veja o que informar no eSocial e por que rever também a SST.",
    data: "2026-12-24",
    tema: "eSocial",
    imagem: "blog-jornada",
    imagemAlt: "Calendário com dois dias de folga marcados por semana e um relógio",
    servico: "assessoria",
    partes: [
      {
        titulo: "O que mudou na jornada",
        textos: [
          "A Emenda Constitucional nº 141/2026 acabou com a escala de seis dias de trabalho para um de descanso. As regras valem desde 16 de dezembro de 2026.",
        ],
        lista: [
          "Dois dias de descanso por semana, de preferência com um deles no domingo.",
          "Limite de 42 horas semanais, com nova redução para 40 horas em um ano.",
          "A mudança não autoriza reduzir o salário.",
        ],
      },
      {
        titulo: "O que enviar ao eSocial",
        textos: [
          "Todos os contratos ativos precisam ser atualizados até 15 de janeiro de 2027, inclusive os de quem já tinha duas folgas e trabalhava menos de 42 horas.",
        ],
        lista: [
          "Revise a jornada contratual de cada empregado.",
          "Envie o evento S-2206 com o novo código de jornada e a carga semanal.",
          "Nas admissões a partir de 16 de dezembro, use os novos códigos já no S-2200.",
        ],
      },
      {
        titulo: "Por que a SST entra nessa conversa",
        textos: [
          "Quando a escala muda, muda também a forma de trabalhar: turnos, ritmo, pausas e quantidade de pessoas por posto. Isso pode alterar os riscos registrados no PGR.",
          "Aproveite a revisão para conferir se os exames e os treinamentos cabem na nova escala e se alguém ficou com sobrecarga.",
        ],
      },
    ],
    fontes: [
      {
        nome: "Portal eSocial, 27/11/2026",
        url: "https://www.gov.br/esocial/pt-br/noticias/fim-da-escala-6x1-empregadores-devem-informar-as-mudancas-nas-jornadas-de-trabalho-no-esocial-ate-15-de-janeiro",
      },
    ],
  },
  {
    slug: "riscos-psicossociais-na-nr-01",
    titulo: "Riscos psicossociais na NR-01: por onde a sua empresa começa",
    resumo: "Questionário sozinho não basta. Entenda o que a norma pede e os primeiros passos.",
    data: "2026-12-24",
    tema: "Saúde mental",
    imagem: "blog-psicossocial",
    imagemAlt: "Duas pessoas conversando sentadas em poltronas",
    servico: "seguranca",
    partes: [
      {
        titulo: "O que são",
        textos: [
          "São fatores da organização do trabalho que podem adoecer as pessoas: sobrecarga, metas abusivas, assédio, falta de apoio ou de clareza sobre a função.",
          "Desde 26 de maio de 2026, eles fazem parte do gerenciamento de riscos das empresas.",
        ],
      },
      {
        titulo: "O que o Ministério do Trabalho esclareceu",
        textos: [
          "O material de perguntas e respostas do Ministério traz pontos que ajudam a não errar:",
        ],
        lista: [
          "A avaliação entra na Avaliação Ergonômica Preliminar (AEP), prevista na NR-17.",
          "Aplicar só um questionário não comprova a gestão. O resultado precisa de análise técnica.",
          "O foco está nas condições de trabalho, e não no diagnóstico de cada pessoa.",
          "O trabalho remoto e o híbrido também entram.",
          "Não há uma ferramenta única exigida pela fiscalização.",
        ],
      },
      {
        titulo: "Um começo possível",
        textos: ["Os passos abaixo cabem em empresas de qualquer tamanho:"],
        lista: [
          "Ouça as equipes, com segurança para falar.",
          "Observe como o trabalho acontece de verdade, e não só como está no papel.",
          "Registre os riscos no inventário e defina ações com responsável e prazo.",
          "Volte para conferir se a ação funcionou.",
        ],
      },
    ],
    fontes: [
      {
        nome: "Ministério do Trabalho e Emprego, 06/05/2026",
        url: "https://www.gov.br/trabalho-e-emprego/pt-br/noticias-e-conteudo/2026/maio/mte-publica-guia-de-perguntas-e-respostas-para-orientar-empresas-sobre-mudancas-da-nr-1",
      },
      { nome: "NR-01", url: `${NRS}/nr-1` },
    ],
  },
  {
    slug: "pgr-e-pcmso-qual-a-diferenca",
    titulo: "PGR e PCMSO: qual é a diferença e por que um depende do outro",
    resumo:
      "Um cuida do ambiente, o outro cuida das pessoas. Quando não conversam, a empresa fica exposta.",
    data: "2026-12-24",
    tema: "Documentos",
    imagem: "blog-pgr-pcmso",
    imagemAlt: "Duas pranchetas lado a lado, uma com um escudo e outra com um coração",
    servico: "seguranca",
    partes: [
      {
        titulo: "PGR: o ambiente",
        textos: [
          "O Programa de Gerenciamento de Riscos reúne o inventário de riscos e o plano de ação. Ele responde a duas perguntas: o que pode machucar ou adoecer alguém aqui, e o que vamos fazer sobre isso.",
        ],
      },
      {
        titulo: "PCMSO: as pessoas",
        textos: [
          "O Programa de Controle Médico de Saúde Ocupacional define quais exames cada função precisa e de quanto em quanto tempo. É elaborado por um médico do trabalho.",
        ],
      },
      {
        titulo: "Onde os dois se encontram",
        textos: [
          "O PCMSO parte dos riscos do PGR. Se o PGR diz que há ruído em um setor, o PCMSO prevê audiometria para quem trabalha nele. Quando o PGR está desatualizado, os exames também ficam errados.",
        ],
      },
      {
        titulo: "Empresas pequenas",
        textos: [
          "Algumas microempresas e empresas de pequeno porte, de grau de risco 1 ou 2, podem ser dispensadas de elaborar os programas, nas condições da NR-01. Os exames e o ASO continuam obrigatórios.",
        ],
      },
    ],
    fontes: [{ nome: "NR-01", url: `${NRS}/nr-1` }],
  },
  {
    slug: "exames-ocupacionais-prazos",
    titulo: "Os cinco exames ocupacionais e o prazo de cada um",
    resumo:
      "Admissional, periódico, retorno, mudança de risco e demissional: quando marcar para não atrasar.",
    data: "2026-12-24",
    tema: "Exames",
    imagem: "blog-aso",
    imagemAlt: "Atestado de saúde ocupacional com carimbo de apto e um estetoscópio",
    servico: "medicina",
    partes: [
      {
        titulo: "Os prazos",
        textos: ["Todos terminam com o Atestado de Saúde Ocupacional, o ASO."],
        lista: [
          "Admissional: antes de a pessoa começar a trabalhar.",
          "Periódico: todo ano para quem tem exposição a riscos ou doença crônica que aumente a sensibilidade a eles. Para os demais, a cada dois anos.",
          "Retorno ao trabalho: antes de voltar, depois de 30 dias ou mais de afastamento por doença, acidente ou parto.",
          "Mudança de risco: antes de assumir a atividade com riscos diferentes.",
          "Demissional: em até 10 dias do fim do contrato.",
        ],
      },
      {
        titulo: "Quando o demissional é dispensado",
        textos: [
          "Se o último exame ocupacional foi feito há menos de 135 dias, nas empresas de grau de risco 1 e 2, ou há menos de 90 dias, nas de grau 3 e 4, o demissional pode ser dispensado.",
        ],
      },
      {
        titulo: "Como não perder a data",
        textos: [
          "Tenha a lista de vencimentos à mão e convoque a equipe com antecedência. No OrkeSSTra, o seu RH vê os exames em dia, a vencer e vencidos e envia o convite pelo WhatsApp.",
        ],
      },
    ],
    fontes: [{ nome: "NR-07", url: `${NRS}/norma-regulamentadora-no-7-nr-7` }],
  },
  {
    slug: "cat-quando-e-como-emitir",
    titulo: "Aconteceu um acidente: quando e como emitir a CAT",
    resumo:
      "O prazo é curto e vale mesmo sem afastamento. Veja o passo a passo das primeiras horas.",
    data: "2026-12-24",
    tema: "Acidentes",
    imagem: "blog-cat",
    imagemAlt: "Maleta de primeiros socorros, capacete e relógio",
    servico: "assessoria",
    partes: [
      {
        titulo: "Primeiro, a pessoa",
        textos: ["Garanta o socorro e isole o local. O papel vem depois do atendimento."],
      },
      {
        titulo: "O prazo da CAT",
        textos: [
          "A empresa comunica o acidente até o primeiro dia útil seguinte. Em caso de morte, a comunicação é imediata. A CAT é emitida mesmo quando não há afastamento.",
          "O envio é feito pelo evento S-2210 do eSocial. Se a empresa não emitir, podem fazê-lo o próprio trabalhador, seus dependentes, o sindicato, o médico ou uma autoridade pública.",
        ],
      },
      {
        titulo: "O que separar",
        textos: ["Com estes dados em mãos, o envio é rápido:"],
        lista: [
          "Data, hora, local e o que a pessoa fazia.",
          "Parte do corpo atingida e o que causou a lesão.",
          "Dados do atendimento médico, com o CID.",
          "Nome de quem presenciou.",
        ],
      },
      {
        titulo: "Depois do envio",
        textos: [
          "Investigue a causa, atualize o PGR e converse com a equipe. O objetivo é que não aconteça de novo.",
        ],
      },
    ],
    fontes: [
      {
        nome: "Lei nº 8.213/1991, art. 22",
        url: "https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm",
      },
    ],
  },
  {
    slug: "epi-entregar-nao-basta",
    titulo: "EPI: entregar o equipamento não basta",
    resumo:
      "Escolha, orientação, registro e troca. O que a empresa precisa fazer para a proteção funcionar.",
    data: "2026-12-24",
    tema: "Segurança",
    imagem: "blog-epi",
    imagemAlt: "Prateleira com capacete, óculos, protetor auricular, luva, bota e colete",
    servico: "seguranca",
    partes: [
      {
        titulo: "O EPI vem por último",
        textos: [
          "Antes dele, a empresa tenta eliminar o risco, instala proteções coletivas e reorganiza o trabalho. O EPI cobre o que sobrou ou o período até a solução ficar pronta.",
        ],
      },
      {
        titulo: "O que cabe à empresa",
        textos: ["A NR-06 pede mais do que a entrega:"],
        lista: [
          "Escolher o equipamento certo para o risco, com CA válido.",
          "Fornecer sem custo e trocar quando estragar ou se perder.",
          "Orientar sobre o uso, a guarda e a conservação.",
          "Registrar a entrega e exigir o uso.",
        ],
      },
      {
        titulo: "O que cabe ao trabalhador",
        textos: [
          "Usar o EPI na atividade certa, guardar com cuidado e avisar quando ele não servir mais.",
        ],
      },
      {
        titulo: "Um teste rápido",
        textos: [
          "Ande pela operação e pergunte a três pessoas por que elas usam aquele equipamento. Se ninguém souber responder, falta treinamento, e não EPI.",
        ],
      },
    ],
    fontes: [{ nome: "NR-06", url: `${NRS}/norma-regulamentadora-no-6-nr-6` }],
  },
];

export const artigoPorSlug = (slug: string) => ARTIGOS.find((a) => a.slug === slug);

/** Minutos de leitura, a 200 palavras por minuto. */
export const minutosDeLeitura = (a: Artigo) =>
  Math.max(
    1,
    Math.round(
      a.partes
        .flatMap((p) => [p.titulo, ...p.textos, ...(p.lista ?? [])])
        .join(" ")
        .split(/\s+/).length / 200,
    ),
  );
