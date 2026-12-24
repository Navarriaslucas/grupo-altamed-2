/* Dicionário de termos de SST (/dicionario-sst e /entenda-sst). Para incluir um termo, acrescente uma linha.
 * REVISÃO TÉCNICA: definições gerais; peça conferência ao time técnico ao alterar. */
export const TEMAS_DICIONARIO = [
  "Documentos",
  "Exames",
  "Segurança",
  "eSocial",
  "Benefícios",
] as const;
export type Termo = {
  termo: string;
  nome?: string;
  texto: string;
  tema: (typeof TEMAS_DICIONARIO)[number];
};

const t = (tema: Termo["tema"], termo: string, texto: string, nome?: string): Termo => ({
  tema,
  termo,
  texto,
  ...(nome ? { nome } : {}),
});

export const TERMOS: readonly Termo[] = [
  t(
    "Segurança",
    "Acidente de trabalho",
    "Acidente que acontece pelo exercício do trabalho e causa lesão, afastamento ou morte. A doença causada pelo trabalho é tratada da mesma forma.",
  ),
  t(
    "Segurança",
    "Acidente de trajeto",
    "Acidente no caminho entre a casa e o trabalho, ou na volta.",
  ),
  t(
    "Documentos",
    "AEP",
    "Primeira análise das condições de ergonomia de uma atividade, prevista na NR-17. É nela que entram também os riscos psicossociais.",
    "Avaliação Ergonômica Preliminar",
  ),
  t(
    "Documentos",
    "AET",
    "Estudo mais profundo da ergonomia, feito quando a avaliação preliminar não basta ou o caso exige.",
    "Análise Ergonômica do Trabalho",
  ),
  t(
    "Exames",
    "Acuidade visual",
    "Teste que mede a capacidade de enxergar de perto e de longe. Comum para quem dirige ou opera máquinas.",
  ),
  t(
    "Segurança",
    "Agente nocivo",
    "Algo presente no ambiente que pode fazer mal à saúde, como ruído, calor, poeira, produto químico ou micro-organismo.",
  ),
  t(
    "Exames",
    "Anamnese",
    "Conversa do médico com o trabalhador sobre a saúde, o histórico e a rotina de trabalho.",
  ),
  t(
    "Benefícios",
    "Aposentadoria especial",
    "Aposentadoria de quem trabalhou exposto a agentes nocivos nas condições previstas em lei.",
  ),
  t(
    "Exames",
    "Apto e inapto",
    "Conclusão do ASO. Diz se a pessoa pode, ou não, exercer aquela função naquele momento.",
  ),
  t(
    "Exames",
    "ASO",
    "Atestado emitido pelo médico ao fim de cada exame ocupacional. Informa os riscos da função, os exames feitos e se a pessoa está apta.",
    "Atestado de Saúde Ocupacional",
  ),
  t("Exames", "Audiometria", "Exame que mede a audição. Acompanha quem trabalha exposto a ruído."),
  t(
    "Benefícios",
    "Auxílio por incapacidade temporária",
    "Benefício do INSS para quem fica afastado do trabalho por doença ou acidente. Antes era chamado de auxílio-doença.",
  ),
  t(
    "Segurança",
    "CA",
    "Número que comprova que o equipamento de proteção foi avaliado e pode ser vendido e usado como EPI.",
    "Certificado de Aprovação",
  ),
  t(
    "eSocial",
    "CAT",
    "Aviso oficial de um acidente ou de uma doença do trabalho. Vai ao governo pelo evento S-2210.",
    "Comunicação de Acidente de Trabalho",
  ),
  t(
    "Documentos",
    "CID",
    "Código internacional que identifica uma doença. Só aparece em atestado com a concordância do paciente.",
    "Classificação Internacional de Doenças",
  ),
  t(
    "Segurança",
    "CIPA",
    "Comissão com representantes da empresa e dos empregados que ajuda a prevenir acidentes, doenças e assédio. Regras na NR-05.",
    "Comissão Interna de Prevenção de Acidentes e de Assédio",
  ),
  t(
    "Documentos",
    "CNAE",
    "Código da atividade econômica da empresa. Ajuda a definir o grau de risco.",
    "Classificação Nacional de Atividades Econômicas",
  ),
  t(
    "Segurança",
    "DDS",
    "Conversa curta sobre segurança, feita antes de começar o turno.",
    "Diálogo Diário de Segurança",
  ),
  t(
    "Exames",
    "Demissional",
    "Exame feito em até 10 dias do fim do contrato. Pode ser dispensado se houver um exame recente, dentro do prazo da NR-07.",
  ),
  t(
    "Segurança",
    "EPC",
    "Proteção que cuida de todos no ambiente, como guarda-corpo, exaustor e proteção de máquina.",
    "Equipamento de Proteção Coletiva",
  ),
  t(
    "Segurança",
    "EPI",
    "Proteção de uso individual, como capacete, luva, óculos e protetor auricular. A empresa fornece sem custo.",
    "Equipamento de Proteção Individual",
  ),
  t(
    "Segurança",
    "Ergonomia",
    "Adaptação do trabalho às pessoas: postura, mobiliário, esforço, ritmo e organização. Regras na NR-17.",
  ),
  t(
    "eSocial",
    "eSocial",
    "Sistema do governo que reúne as informações de trabalho, previdência e folha. A SST usa três eventos: S-2210, S-2220 e S-2240.",
  ),
  t(
    "Segurança",
    "Espaço confinado",
    "Lugar que não foi feito para alguém ficar, com entrada limitada e ar que pode ser perigoso, como tanque e silo. Regras na NR-33.",
  ),
  t(
    "Exames",
    "Espirometria",
    "Teste de sopro que avalia a respiração. Acompanha quem lida com poeira, fumos ou usa respirador.",
  ),
  t(
    "Benefícios",
    "FAP",
    "Índice por empresa que aumenta ou reduz a contribuição do RAT, conforme o histórico de acidentes.",
    "Fator Acidentário de Prevenção",
  ),
  t(
    "Documentos",
    "Ficha de EPI",
    "Registro de cada equipamento entregue ao trabalhador, com data, CA e assinatura.",
  ),
  t(
    "Segurança",
    "Grau de risco",
    "Número de 1 a 4 que indica o risco da atividade da empresa. Muda exigências como CIPA, SESMT e prazos.",
  ),
  t(
    "Documentos",
    "GRO",
    "Processo contínuo de identificar perigos, avaliar riscos e agir para reduzi-los. O PGR é o registro desse trabalho.",
    "Gerenciamento de Riscos Ocupacionais",
  ),
  t(
    "Benefícios",
    "Insalubridade",
    "Trabalho com exposição a agentes nocivos acima dos limites da NR-15. Dá direito a um adicional.",
  ),
  t(
    "Documentos",
    "Inventário de riscos",
    "Parte do PGR que lista os perigos, quem está exposto e o nível de cada risco.",
  ),
  t(
    "Documentos",
    "Laudo",
    "Documento técnico, assinado por profissional habilitado, que registra uma avaliação e a sua conclusão.",
  ),
  t(
    "Documentos",
    "LTCAT",
    "Laudo que registra a exposição a agentes nocivos para fins de aposentadoria.",
    "Laudo Técnico das Condições Ambientais do Trabalho",
  ),
  t("Exames", "Médico coordenador", "Médico do trabalho responsável pelo PCMSO da empresa."),
  t(
    "Exames",
    "Mudança de risco",
    "Exame feito antes de a pessoa assumir uma atividade com riscos diferentes dos atuais.",
  ),
  t(
    "Benefícios",
    "NTEP",
    "Relação estatística entre a atividade da empresa e uma doença. O INSS usa para reconhecer a origem no trabalho.",
    "Nexo Técnico Epidemiológico Previdenciário",
  ),
  t(
    "Segurança",
    "NR",
    "Norma do Ministério do Trabalho com regras de saúde e segurança. Cada uma trata de um tema.",
    "Norma Regulamentadora",
  ),
  t(
    "Documentos",
    "Ordem de serviço",
    "Orientação por escrito sobre os riscos da função e os cuidados que a pessoa deve tomar.",
  ),
  t(
    "Documentos",
    "PCMSO",
    "Programa que define os exames de cada função e acompanha a saúde da equipe. Regras na NR-07.",
    "Programa de Controle Médico de Saúde Ocupacional",
  ),
  t(
    "Segurança",
    "Perigo e risco",
    "Perigo é o que pode causar dano. Risco é a chance de o dano acontecer, somada à gravidade dele.",
  ),
  t(
    "Benefícios",
    "Periculosidade",
    "Trabalho com risco acentuado, como inflamáveis, explosivos e eletricidade. Dá direito a um adicional. Regras na NR-16.",
  ),
  t(
    "Exames",
    "Periódico",
    "Exame repetido durante o contrato: em geral a cada dois anos, ou todo ano para quem tem exposição a riscos.",
  ),
  t(
    "Documentos",
    "PGR",
    "Programa com o inventário de riscos e o plano de ação da empresa. Regras na NR-01.",
    "Programa de Gerenciamento de Riscos",
  ),
  t(
    "Documentos",
    "PPP",
    "Histórico das atividades e exposições do trabalhador. Hoje é eletrônico, a partir do eSocial.",
    "Perfil Profissiográfico Previdenciário",
  ),
  t(
    "Segurança",
    "PT",
    "Autorização escrita para um trabalho de maior risco, com as medidas de segurança conferidas antes.",
    "Permissão de Trabalho",
  ),
  t(
    "Benefícios",
    "RAT",
    "Contribuição da empresa que financia os benefícios por acidente. Varia de 1% a 3%, conforme o risco.",
    "Riscos Ambientais do Trabalho",
  ),
  t(
    "Exames",
    "Retorno ao trabalho",
    "Exame feito antes de voltar, depois de 30 dias ou mais de afastamento por doença, acidente ou parto.",
  ),
  t(
    "Segurança",
    "Riscos psicossociais",
    "Fatores da organização do trabalho que podem adoecer, como sobrecarga, assédio e falta de apoio. Entram no gerenciamento de riscos.",
  ),
  t("eSocial", "S-2210", "Evento do eSocial que envia a CAT."),
  t("eSocial", "S-2220", "Evento do eSocial que envia os exames e o ASO de cada trabalhador."),
  t("eSocial", "S-2240", "Evento do eSocial que informa a exposição a agentes nocivos."),
  t(
    "Segurança",
    "SESMT",
    "Equipe própria de profissionais de saúde e segurança. É exigida conforme o grau de risco e o número de empregados.",
    "Serviço Especializado em Segurança e Medicina do Trabalho",
  ),
  t(
    "Segurança",
    "SIPAT",
    "Semana de palestras e ações de prevenção que a CIPA organiza todo ano.",
    "Semana Interna de Prevenção de Acidentes do Trabalho",
  ),
  t(
    "Segurança",
    "Trabalho em altura",
    "Atividade acima de 2 metros do nível inferior, com risco de queda. Regras na NR-35.",
  ),
];

export const semAcento = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
export const idDoTermo = (t: Termo) => semAcento(t.termo).replace(/[^a-z0-9]+/g, "-");

/** Termos em ordem alfabética, filtrados pela busca (sem acento) e pelo tema. */
export function buscarTermos(busca: string, tema?: string): Termo[] {
  const q = semAcento(busca.trim());
  return TERMOS.filter(
    (x) =>
      (!tema || x.tema === tema) &&
      (!q || semAcento(`${x.termo} ${x.nome ?? ""} ${x.texto}`).includes(q)),
  ).sort((a, b) => {
    // Quem tem a busca no próprio nome vem antes de quem só a cita no texto
    const nota = (x: Termo) => (q && semAcento(`${x.termo} ${x.nome ?? ""}`).includes(q) ? 0 : 1);
    return nota(a) - nota(b) || semAcento(a.termo).localeCompare(semAcento(b.termo));
  });
}
