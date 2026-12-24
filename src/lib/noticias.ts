/* Notícias reais de SST, sempre com o link da fonte original (/noticias-sst e /entenda-sst).
 * Para incluir: abra a notícia, confira título e data e escreva um resumo com as suas palavras.
 * Nunca copie o texto da fonte nem publique notícia sem link. */
export type Noticia = {
  titulo: string;
  resumo: string;
  fonte: string;
  data: string; // AAAA-MM-DD, a data que aparece na fonte
  url: string;
  tema: "Normas" | "eSocial" | "Saúde mental" | "Acidentes";
};

const MTE = "https://www.gov.br/trabalho-e-emprego/pt-br/noticias-e-conteudo/2026";
const EBC = "https://agenciabrasil.ebc.com.br";

export const NOTICIAS: readonly Noticia[] = [
  {
    titulo: "CTPP aprova mudanças em normas de segurança e saúde no trabalho",
    resumo:
      "A NR-18 terá regras para argamassadeiras e texto novo sobre instalações elétricas. A NR-38 muda o calçado de segurança da limpeza urbana. As mudanças ainda dependem de portaria.",
    fonte: "Ministério do Trabalho e Emprego",
    data: "2026-12-11",
    url: `${MTE}/dezembro/ctpp-aprova-mudancas-em-normas-de-seguranca-e-saude-no-trabalho`,
    tema: "Normas",
  },
  {
    titulo: "MTE lança CANPAT Construção 2027 para reforçar a prevenção em pequenas e médias obras",
    resumo:
      "A campanha terá dez transmissões nacionais ao longo do ano, com orientação prática para canteiros de obras.",
    fonte: "Ministério do Trabalho e Emprego",
    data: "2026-12-08",
    url: `${MTE}/dezembro/mte-lanca-canpat-construcao-2027-para-reforcar-a-prevencao-de-acidentes-em-pequenas-e-medias-obras`,
    tema: "Acidentes",
  },
  {
    titulo: "Governo regulamenta jornada de trabalho e repouso semanal em regimes especiais",
    resumo:
      "A Portaria MTE nº 2.141/26 trata de categorias com regras próprias, como teleatendimento, mineração e transporte aéreo, e de quem trabalha longe da base.",
    fonte: "Ministério do Trabalho e Emprego",
    data: "2026-12-04",
    url: `${MTE}/dezembro/governo-federal-regulamenta-jornada-de-trabalho-e-repouso-semanal-em-regimes-especiais`,
    tema: "Normas",
  },
  {
    titulo:
      "Fim da escala 6x1: empresas devem informar as novas jornadas no eSocial até 15 de janeiro",
    resumo:
      "A atualização vale para todos os vínculos ativos, inclusive de quem já folgava dois dias por semana. As novas regras de jornada valem desde 16 de dezembro de 2026.",
    fonte: "Portal eSocial",
    data: "2026-11-27",
    url: "https://www.gov.br/esocial/pt-br/noticias/fim-da-escala-6x1-empregadores-devem-informar-as-mudancas-nas-jornadas-de-trabalho-no-esocial-ate-15-de-janeiro",
    tema: "eSocial",
  },
  {
    titulo:
      "Fundacentro lança livro sobre sinais de alerta para a prevenção de acidentes de trabalho",
    resumo:
      "A publicação apresenta um método para perceber os sinais que aparecem antes de um acidente.",
    fonte: "Fundacentro",
    data: "2026-10-28",
    url: "https://www.gov.br/fundacentro/pt-br/comunicacao/noticias/noticias/2026/outubro/fundacentro-lanca-livro-sobre-sinais-de-alerta-para-a-prevencao-de-acidentes-de-trabalho",
    tema: "Acidentes",
  },
  {
    titulo: "MTE identifica aumento de afastamentos do trabalho relacionados ao vício em jogos",
    resumo:
      "Os benefícios por incapacidade ligados ao jogo patológico passaram de 67 pessoas em 2023 para 361 em 2025.",
    fonte: "Ministério do Trabalho e Emprego",
    data: "2026-10-28",
    url: `${MTE}/outubro/mte-identifica-aumento-de-afastamentos-do-trabalho-relacionados-ao-vicio-em-jogos`,
    tema: "Saúde mental",
  },
  {
    titulo: "Afastamentos por saúde mental ultrapassam 546 mil em 2025",
    resumo:
      "O total subiu mais de 15% em um ano, segundo o Ministério da Previdência. Ansiedade e depressão lideram.",
    fonte: "Agência Brasil",
    data: "2026-10-20",
    url: `${EBC}/radioagencia-nacional/saude/audio/2026-10/afastamentos-por-saude-mental-ultrapassam-546-mil-em-2025`,
    tema: "Saúde mental",
  },
  {
    titulo: "Brasil registra mais de 1,8 milhão de acidentes de trabalho desde 2023",
    resumo:
      "São 1.843.604 registros entre janeiro de 2023 e maio de 2026, segundo a Anamt. Sudeste e Sul concentram 72,6% deles.",
    fonte: "Agência Brasil",
    data: "2026-07-29",
    url: `${EBC}/geral/noticia/2026-07/brasil-registra-mais-de-18-milhao-de-acidentes-de-trabalho-desde-2023`,
    tema: "Acidentes",
  },
  {
    titulo: "Novas regras sobre saúde mental no trabalho entram em vigor",
    resumo:
      "Os riscos psicossociais passam a fazer parte do gerenciamento de riscos de todas as empresas, pela NR-01.",
    fonte: "Agência Brasil",
    data: "2026-05-26",
    url: `${EBC}/radioagencia-nacional/saude/audio/2026-05/novas-regras-sobre-saude-mental-no-trabalho-entram-em-vigor-hoje`,
    tema: "Saúde mental",
  },
  {
    titulo: "MTE publica perguntas e respostas sobre as mudanças da NR-1",
    resumo:
      "O material explica como avaliar os riscos psicossociais e o que a fiscalização vai observar.",
    fonte: "Ministério do Trabalho e Emprego",
    data: "2026-05-06",
    url: `${MTE}/maio/mte-publica-guia-de-perguntas-e-respostas-para-orientar-empresas-sobre-mudancas-da-nr-1`,
    tema: "Normas",
  },
];

const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
/** "2026-12-11" → "11 dez 2026", igual no servidor e no navegador. */
export const dataCurta = (iso: string) => {
  const [a, m, d] = iso.split("-");
  return `${Number(d)} ${MESES[Number(m) - 1]} ${a}`;
};
