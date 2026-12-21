/**
 * Calendário SST 2027 do Grupo Altamed: campanhas do ano, ideias de ação,
 * datas de saúde e segurança e feriados nacionais, como no PDF oficial.
 * Os dias da semana são calculados (nunca digitados). Sem aliases "@/" para
 * rodar também em scripts/testar-site-forms.mjs.
 */
export const ANO_CALENDARIO = 2027;

export const MESES = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
] as const;

export const DIAS_SEMANA = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"] as const;

/** Campanha de cada mês (índice 0 = janeiro). `cores` pinta a faixa do mês. */
export const campanhas = [
  {
    nome: "Janeiro Branco",
    tema: "Mês de atenção à saúde mental",
    acao: "Roda de conversa sobre saúde mental com RH e lideranças e divulgação dos canais de apoio da empresa.",
    cores: ["#dfe7ea"],
  },
  {
    nome: "Fevereiro Laranja e Roxo",
    tema: "Leucemia, Alzheimer, lúpus e fibromialgia",
    acao: "Palestra de conscientização com divulgação de canais de acolhimento e acompanhamento aos colaboradores.",
    cores: ["#f08a24", "#7b4bb3"],
  },
  {
    nome: "Março Azul-Marinho e Lilás",
    tema: "Câncer colorretal e câncer do colo do útero",
    acao: "Palestra e material educativo sobre prevenção, com incentivo aos exames preventivos.",
    cores: ["#1f3a6e", "#b497d6"],
  },
  {
    nome: "Abril Verde",
    tema: "Mês de conscientização sobre segurança e saúde no trabalho",
    acao: "Semana de SST: diálogos de segurança por setor, inspeção das áreas e reconhecimento de boas práticas.",
    cores: ["#2e9b57"],
  },
  {
    nome: "Maio Amarelo",
    tema: "Segurança no trânsito",
    acao: "Ação educativa sobre segurança no trânsito para quem se desloca ao trabalho ou dirige a serviço.",
    cores: ["#f2c230"],
  },
  {
    nome: "Junho Vermelho",
    tema: "Doação de sangue",
    acao: "Campanha interna de doação de sangue em parceria com o hemocentro da região.",
    cores: ["#d63b3b"],
  },
  {
    nome: "Julho Amarelo",
    tema: "Prevenção das hepatites virais",
    acao: "Informativo sobre hepatites virais e incentivo à verificação da situação vacinal da equipe.",
    cores: ["#f2c230"],
  },
  {
    nome: "Agosto Dourado e Lilás",
    tema: "Aleitamento materno e combate à violência contra a mulher",
    acao: "Sala de apoio e orientação sobre amamentação, mais roda de conversa sobre respeito no trabalho.",
    cores: ["#d4a52a", "#b497d6"],
  },
  {
    nome: "Setembro Amarelo",
    tema: "Prevenção do suicídio e valorização da vida",
    acao: "Rodas de conversa, preparo das lideranças para acolher e divulgação de canais de apoio, como o CVV (188).",
    cores: ["#f2c230"],
  },
  {
    nome: "Outubro Rosa",
    tema: "Prevenção do câncer de mama",
    acao: "Palestra sobre prevenção e incentivo ao exame preventivo, com agenda flexível para consultas.",
    cores: ["#e86aa6"],
  },
  {
    nome: "Novembro Azul",
    tema: "Saúde do homem e prevenção do câncer de próstata",
    acao: "Palestra sobre saúde do homem e incentivo à consulta de rotina e aos exames preventivos.",
    cores: ["#2f7fd1"],
  },
  {
    nome: "Dezembro Vermelho e Laranja",
    tema: "Prevenção do HIV/Aids e do câncer de pele",
    acao: "Informativo sobre prevenção de ISTs e orientação sobre proteção da pele e uso de protetor solar.",
    cores: ["#d63b3b", "#f08a24"],
  },
] as const;

export type TipoData = "feriado" | "facultativo" | "comemorativa" | "sst";
export type DataCalendario = { mes: number; dia: number; tipo: TipoData; nome: string };

export const ROTULO_TIPO: Record<TipoData, string> = {
  feriado: "Feriado",
  facultativo: "Ponto facultativo",
  comemorativa: "Data comemorativa",
  sst: "Data de saúde e segurança",
};

const d = (mes: number, dia: number, tipo: TipoData, nome: string): DataCalendario => ({ mes, dia, tipo, nome });

/** Todas as datas marcadas no PDF, em ordem (mês de 1 a 12). */
export const datas: readonly DataCalendario[] = [
  d(1, 1, "feriado", "Ano Novo"),
  d(1, 31, "sst", "Dia Mundial de Combate à Hanseníase"),
  d(2, 4, "sst", "Dia Mundial do Câncer"),
  d(2, 8, "facultativo", "Carnaval"),
  d(2, 9, "facultativo", "Carnaval"),
  d(2, 10, "facultativo", "Quarta de Cinzas"),
  d(2, 28, "sst", "Dia Mundial de Combate às LER/DORT"),
  d(3, 3, "sst", "Dia Mundial da Audição"),
  d(3, 8, "sst", "Dia Internacional da Mulher"),
  d(3, 22, "sst", "Dia Mundial da Água"),
  d(3, 24, "sst", "Dia Mundial de Combate à Tuberculose"),
  d(3, 26, "feriado", "Sexta-feira Santa"),
  d(3, 28, "comemorativa", "Páscoa"),
  d(4, 6, "sst", "Dia Mundial da Atividade Física"),
  d(4, 7, "sst", "Dia Mundial da Saúde"),
  d(4, 21, "feriado", "Tiradentes"),
  d(4, 26, "sst", "Dia Nacional de Prevenção da Hipertensão"),
  d(
    4,
    28,
    "sst",
    "Dia Mundial da Segurança e Saúde no Trabalho e Dia Nacional em Memória das Vítimas de Acidentes e Doenças do Trabalho",
  ),
  d(5, 1, "feriado", "Dia do Trabalho"),
  d(5, 5, "sst", "Dia Mundial da Higiene das Mãos"),
  d(5, 27, "facultativo", "Corpus Christi"),
  d(5, 31, "sst", "Dia Mundial sem Tabaco"),
  d(6, 5, "sst", "Dia Mundial do Meio Ambiente"),
  d(6, 12, "sst", "Dia Mundial de Combate ao Trabalho Infantil"),
  d(6, 14, "sst", "Dia Mundial do Doador de Sangue"),
  d(7, 2, "sst", "Dia do Bombeiro"),
  d(7, 27, "sst", "Dia Nacional de Prevenção de Acidentes do Trabalho"),
  d(7, 28, "sst", "Dia Mundial de Luta contra as Hepatites Virais"),
  d(8, 5, "sst", "Dia Nacional da Saúde"),
  d(8, 29, "sst", "Dia Nacional de Combate ao Fumo"),
  d(9, 7, "feriado", "Independência"),
  d(9, 10, "sst", "Dia Mundial de Prevenção do Suicídio"),
  d(9, 21, "sst", "Dia Nacional de Luta da Pessoa com Deficiência"),
  d(9, 25, "sst", "Dia Nacional do Trânsito"),
  d(9, 29, "sst", "Dia Mundial do Coração"),
  d(10, 10, "sst", "Dia Mundial da Saúde Mental"),
  d(10, 12, "feriado", "Nossa Senhora Aparecida"),
  d(10, 14, "sst", "Dia Mundial da Visão"),
  d(10, 18, "sst", "Dia do Médico"),
  d(10, 29, "sst", "Dia Mundial do AVC"),
  d(11, 2, "feriado", "Finados"),
  d(11, 14, "sst", "Dia Mundial do Diabetes"),
  d(11, 15, "feriado", "Proclamação da República"),
  d(11, 20, "feriado", "Consciência Negra"),
  d(11, 25, "sst", "Dia Internacional pelo Fim da Violência contra a Mulher"),
  d(11, 27, "sst", "Dia do Técnico de Segurança do Trabalho"),
  d(12, 1, "sst", "Dia Mundial de Luta contra a Aids"),
  d(12, 3, "sst", "Dia Internacional das Pessoas com Deficiência"),
  d(12, 25, "feriado", "Natal"),
];

export const FILTROS = ["todos", "campanhas", "sst", "feriados"] as const;
export type FiltroCalendario = (typeof FILTROS)[number];

/** O filtro mostra este tipo de data? ("campanhas" esconde as datas e destaca só as campanhas.) */
export function tipoNoFiltro(tipo: TipoData, filtro: FiltroCalendario): boolean {
  if (filtro === "todos") return true;
  if (filtro === "sst") return tipo === "sst";
  if (filtro === "feriados") return tipo !== "sst";
  return false;
}

/** Mês válido de 1 a 12 (qualquer outra coisa vira o padrão). */
export function mesValido(valor: unknown, padrao = 1): number {
  const n = Number(valor);
  return Number.isInteger(n) && n >= 1 && n <= 12 ? n : padrao;
}

export const diasNoMes = (mes: number) => new Date(Date.UTC(ANO_CALENDARIO, mes, 0)).getUTCDate();
/** Dia da semana do dia 1 (0 = domingo). */
export const primeiroDiaDaSemana = (mes: number) => new Date(Date.UTC(ANO_CALENDARIO, mes - 1, 1)).getUTCDay();
export const diaDaSemana = (mes: number, dia: number) => new Date(Date.UTC(ANO_CALENDARIO, mes - 1, dia)).getUTCDay();

export const campanhaDoMes = (mes: number) => campanhas[mesValido(mes) - 1]!;

export function datasDoMes(mes: number, filtro: FiltroCalendario = "todos"): DataCalendario[] {
  return datas.filter((x) => x.mes === mes && tipoNoFiltro(x.tipo, filtro));
}

export type Hoje = { ano: number; mes: number; dia: number };

/** Data de hoje no horário de Brasília (UTC-3), igual no servidor e no navegador. */
export function hojeEmBrasilia(agora: number = Date.now()): Hoje {
  const x = new Date(agora - 3 * 3600 * 1000);
  return { ano: x.getUTCFullYear(), mes: x.getUTCMonth() + 1, dia: x.getUTCDate() };
}

/** Próximas datas a partir de hoje. Antes de 2027 começa em janeiro; depois de 2027 não há mais nenhuma. */
export function proximasDatas(hoje: Hoje, quantas = 4, filtro: FiltroCalendario = "todos"): DataCalendario[] {
  if (hoje.ano > ANO_CALENDARIO) return [];
  const desde = hoje.ano < ANO_CALENDARIO ? 0 : hoje.mes * 100 + hoje.dia;
  return datas.filter((x) => x.mes * 100 + x.dia >= desde && tipoNoFiltro(x.tipo, filtro)).slice(0, quantas);
}

/** Mês em destaque: o mês atual, ou janeiro enquanto 2027 não começou. */
export function mesEmDestaque(hoje: Hoje): { mes: number; rotulo: string } {
  if (hoje.ano < ANO_CALENDARIO) return { mes: 1, rotulo: "Próxima campanha" };
  return { mes: hoje.mes, rotulo: "Campanha do mês" };
}
