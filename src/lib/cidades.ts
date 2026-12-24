/* =============================================================
 * Páginas de cidade (/unidades/<cidade>): textos de cada uma. Telefone, endereço e horário
 * vêm de `units` (site-seo.ts), a fonte única. Escreva só o que a unidade de fato faz.
 * ============================================================= */
import { linkWhatsapp } from "./site-conteudo";
import { units } from "./site-seo";

export const CIDADES = [
  {
    id: "campinas",
    nome: "Campinas",
    uf: "SP",
    estado: "São Paulo",
    unidade: "campinas",
    titulo: "Medicina e Segurança do Trabalho em Campinas.",
    texto:
      "Exames ocupacionais, programas e treinamentos para empresas de Campinas e região, com uma equipe que conhece a rotina de indústrias, logística, comércio e serviços.",
    proximas: ["Hortolândia", "Sumaré", "Paulínia", "Jaguariúna", "Indaiatuba"],
    mapa: { x: 388.5, y: 418.8 },
    pergunta: [
      "Minha empresa fica perto de Campinas. Posso ser atendido aqui?",
      "Sim. A unidade de Campinas apoia as empresas da região. Se a sua equipe não puder se deslocar, também levamos exames e treinamentos até a empresa.",
    ],
  },
  {
    id: "sao-paulo",
    nome: "São Paulo",
    uf: "SP",
    estado: "São Paulo",
    unidade: "sao-paulo",
    titulo: "Medicina e Segurança do Trabalho em São Paulo.",
    texto:
      "Atendimento para empresas da capital e da Grande São Paulo, com exame marcado pelo WhatsApp e a documentação de SST organizada por uma só equipe.",
    proximas: ["Guarulhos", "Osasco", "Santo André", "São Bernardo do Campo", "Diadema"],
    mapa: { x: 394.6, y: 428.4 },
    pergunta: [
      "Tenho equipes em vários bairros e cidades. Como funciona?",
      "Quem está perto vem à unidade. Para os demais, indicamos a rede credenciada ou levamos o atendimento até a sua empresa.",
    ],
  },
  {
    id: "valinhos",
    nome: "Valinhos",
    uf: "SP",
    estado: "São Paulo",
    unidade: "valinhos",
    titulo: "Medicina e Segurança do Trabalho em Valinhos.",
    texto:
      "Uma unidade para as empresas de Valinhos e das cidades vizinhas cuidarem dos exames e da segurança da equipe sem precisar ir até um grande centro.",
    proximas: ["Vinhedo", "Itatiba", "Louveira", "Itupeva"],
    mapa: { x: 389.4, y: 419.8 },
    pergunta: [
      "Posso escolher entre a unidade de Valinhos e a de Campinas?",
      "Pode. Na conversa você informa a cidade que prefere e a equipe procura o horário na unidade escolhida.",
    ],
  },
  {
    id: "blumenau",
    nome: "Blumenau",
    uf: "SC",
    estado: "Santa Catarina",
    unidade: "blumenau-atendimento",
    titulo: "Medicina e Segurança do Trabalho em Blumenau.",
    texto:
      "A nossa base em Santa Catarina: unidade de atendimento e operações de tecnologia no mesmo local, para empresas do Vale do Itajaí e de todo o estado.",
    proximas: ["Gaspar", "Indaial", "Pomerode", "Timbó", "Brusque"],
    mapa: { x: 359.1, y: 478.6 },
    pergunta: [
      "Minha empresa fica em outra cidade de Santa Catarina. Vocês atendem?",
      "Sim. Além de Blumenau, contamos com clínicas credenciadas no estado para quem tem equipes em outras cidades catarinenses.",
    ],
  },
] as const;

export type Cidade = (typeof CIDADES)[number];
export type CidadeId = Cidade["id"];

export const cidadePorId = (id: unknown): Cidade | undefined => CIDADES.find((c) => c.id === id);
export const unidadeDaCidade = (c: Cidade) => units.find((u) => u.id === c.unidade)!;

/** WhatsApp da unidade, já com a cidade na mensagem. */
export const whatsappDaCidade = (
  c: Cidade,
  assunto = "Gostaria de falar sobre os serviços de SST.",
) =>
  linkWhatsapp(
    `Olá, falo pelo site do Grupo Altamed (unidade ${c.nome}). ${assunto}`,
    unidadeDaCidade(c).tel.slice(1),
  );

/** Endereço no Google Maps, só quando o endereço estiver cadastrado. */
export function mapaDaCidade(c: Cidade): string | undefined {
  const { endereco } = unidadeDaCidade(c);
  return endereco
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${endereco}, ${c.nome} - ${c.uf}`)}`
    : undefined;
}
