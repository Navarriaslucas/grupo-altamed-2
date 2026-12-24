/* =============================================================
 * Explicações de cada página de serviço: o que é, sinais de que está na hora, cartões
 * com ícone e quem faz o quê. Aparecem por src/components/site/ServicoExplica.tsx.
 * REVISÃO TÉCNICA: textos gerais sobre as NRs; peça conferência ao time técnico ao alterar.
 * ============================================================= */
import {
  Accessibility,
  AlarmClock,
  AlertTriangle,
  BarChart3,
  BookOpen,
  Boxes,
  ClipboardList,
  Construction,
  FileCheck2,
  FileClock,
  FileText,
  Flame,
  FolderCheck,
  Fuel,
  HardHat,
  Laptop,
  type LucideIcon,
  Map,
  MonitorPlay,
  Mountain,
  Send,
  ShieldCheck,
  Siren,
  Sparkles,
  Users,
  Warehouse,
  Wrench,
  Zap,
} from "lucide-react";
import { desenho, type FotoSite } from "@/components/site/Foto";
import type { ServicoId } from "./site-conteudo";
import { EXAMES } from "./exames";

export type CartaoIcone = readonly [LucideIcon, string, string];
type Explica = {
  titulo: string;
  texto: readonly string[];
  sinais: readonly string[];
  cartoes: { titulo: string; texto: string; itens: readonly CartaoIcone[] };
  partes: { foto: FotoSite; empresa: readonly string[]; altamed: readonly string[] };
};

export const EXPLICA: Record<ServicoId, Explica> = {
  medicina: {
    titulo: "O que a Medicina do Trabalho faz pela sua empresa.",
    texto: [
      "Ela acompanha a saúde de quem trabalha, da contratação ao desligamento. O PCMSO define quais exames cada função precisa e de quanto em quanto tempo.",
      "Cada consulta termina com o ASO, o atestado que diz se a pessoa está apta para a função. É ele que a fiscalização pede e que vai para o eSocial.",
    ],
    sinais: [
      "Há contratação ou desligamento marcado",
      "Alguém está com o exame periódico vencido",
      "Um colaborador volta de afastamento",
      "A empresa ainda não tem PCMSO",
    ],
    cartoes: {
      titulo: "Os exames que fazemos.",
      texto:
        "O PCMSO indica quais valem para cada função. A oferta muda por unidade: veja na página da sua cidade.",
      itens: EXAMES.map((e) => [e.icone, e.nome, e.texto] as const),
    },
    partes: {
      foto: desenho("serv-medicina", "Consulta entre médica e paciente"),
      empresa: [
        "Lista de colaboradores com função e setor",
        "PGR atual, se já existir",
        "Data de início de quem vai entrar",
        "Melhor cidade para o exame",
      ],
      altamed: [
        "Elabora o PCMSO",
        "Marca e lembra os exames",
        "Emite o ASO",
        "Prepara o evento S-2220 do eSocial",
      ],
    },
  },
  seguranca: {
    titulo: "Encontrar o risco antes do acidente.",
    texto: [
      "Nossos técnicos visitam o local, conversam com as equipes e registram o que pode causar acidente ou doença em cada setor.",
      "Desse levantamento nasce o PGR, com um plano de ação: o que corrigir, quem cuida e até quando. Os laudos completam a documentação que a sua atividade exige.",
    ],
    sinais: [
      "O PGR passou de dois anos ou nunca foi feito",
      "Mudou o endereço, o processo ou uma máquina",
      "Houve acidente ou quase acidente",
      "Um cliente ou a fiscalização pediu os documentos",
    ],
    cartoes: {
      titulo: "Programas e laudos que elaboramos.",
      texto:
        "Nem toda empresa precisa de todos. Depois da visita, indicamos só o que vale para a sua atividade.",
      itens: [
        [ShieldCheck, "PGR", "Inventário dos riscos e plano de ação da empresa."],
        [Map, "Mapa de riscos", "Mostra, em cores, os riscos de cada ambiente."],
        [FileText, "LTCAT", "Registra a exposição a agentes nocivos, para fins de aposentadoria."],
        [FileClock, "PPP", "Histórico de trabalho e exposição de cada pessoa."],
        [Accessibility, "AET", "Análise ergonômica: postura, esforço, mobiliário e ritmo."],
        [
          AlertTriangle,
          "Insalubridade e periculosidade",
          "Laudos que dizem se há direito ao adicional.",
        ],
        [HardHat, "Gestão de EPIs", "Escolha, ficha de entrega e orientação de uso."],
        [ClipboardList, "Ordens de serviço", "Orientações de segurança para cada função."],
      ],
    },
    partes: {
      foto: desenho("serv-seguranca", "Técnicos de segurança diante de uma fábrica"),
      empresa: [
        "Endereço e atividade de cada local",
        "Setores, funções e número de pessoas",
        "Acesso ao local para a visita técnica",
        "Documentos anteriores, se houver",
      ],
      altamed: [
        "Visita e identifica os riscos",
        "Elabora o PGR e os laudos",
        "Explica o plano de ação",
        "Revisa quando algo muda",
      ],
    },
  },
  treinamentos: {
    titulo: "Equipe que sabe o que fazer, e por quê.",
    texto: [
      "As NRs pedem treinamento para atividades como trabalho em altura, eletricidade e espaço confinado. Sem ele, a pessoa não pode exercer a função.",
      "Juntamos teoria e prática com exemplos da sua operação. No fim, cada participante recebe o certificado, e a empresa guarda a lista de presença.",
    ],
    sinais: [
      "Alguém vai assumir uma atividade de risco",
      "Certificados perto do vencimento",
      "Chegou uma máquina nova",
      "Um cliente exige os certificados para liberar o acesso",
    ],
    cartoes: {
      titulo: "Treinamentos por atividade.",
      texto: "Não achou o seu? Pergunte: a lista completa depende das funções da sua equipe.",
      itens: [
        [
          Mountain,
          "Trabalho em altura · NR-35",
          "Para atividades acima de 2 metros com risco de queda.",
        ],
        [
          Zap,
          "Eletricidade · NR-10",
          "Para quem trabalha em instalações elétricas ou perto delas.",
        ],
        [Boxes, "Espaço confinado · NR-33", "Entrada, vigia e supervisão com segurança."],
        [Wrench, "Máquinas · NR-12", "Operação segura e proteções das máquinas."],
        [Warehouse, "Empilhadeira · NR-11", "Movimentação e transporte de materiais."],
        [Users, "CIPA · NR-05", "Prevenção de acidentes e de assédio no trabalho."],
        [HardHat, "EPI · NR-06", "Uso, guarda e conservação dos equipamentos."],
        [Construction, "Construção civil · NR-18", "Segurança para quem trabalha em obras."],
        [Fuel, "Inflamáveis · NR-20", "Para locais com inflamáveis e combustíveis."],
        [Flame, "Combate a incêndio · NR-23", "Prevenção, abandono do local e uso de extintores."],
      ],
    },
    partes: {
      foto: desenho("serv-treinamentos", "Treinamento prático de trabalho em altura"),
      empresa: [
        "Funções e atividades de risco",
        "Número de participantes e turnos",
        "Local para a aula teórica e a prática",
        "ASO válido para atividades de risco",
      ],
      altamed: [
        "Indica os treinamentos de cada função",
        "Leva instrutor e material",
        "Registra a presença",
        "Emite os certificados",
      ],
    },
  },
  online: {
    titulo: "Capacitar sem parar a operação.",
    texto: [
      "Cada colaborador entra na plataforma pelo computador ou celular e estuda no horário que couber na rotina.",
      "O curso online resolve a parte teórica. Quando a norma pede prática, combinamos com a aula presencial e explicamos o que vale para cada caso.",
    ],
    sinais: [
      "A equipe fica em várias cidades",
      "Os turnos não permitem reunir todos",
      "Só falta a reciclagem teórica",
      "Você quer desenvolver novos líderes",
    ],
    cartoes: {
      titulo: "O que dá para aprender na plataforma.",
      texto: "Fale com a equipe para montar a trilha de cada grupo.",
      itens: [
        [BookOpen, "Reciclagem de NRs", "Conteúdo teórico atualizado das normas."],
        [Users, "Liderança e gestão", "Para quem coordena pessoas e resultados."],
        [Laptop, "Pacote Office", "Planilhas, textos e apresentações no dia a dia."],
        [BarChart3, "Negócios", "Cursos complementares para a rotina da empresa."],
        [MonitorPlay, "Aulas a qualquer hora", "Acesso 24 horas, de onde a pessoa estiver."],
        [AlarmClock, "Controle de vencimentos", "A plataforma acompanha a validade dos cursos."],
      ],
    },
    partes: {
      foto: desenho("serv-online", "Aluna assistindo a uma aula no notebook"),
      empresa: [
        "Lista de participantes",
        "Cursos ou funções de cada grupo",
        "Internet e um aparelho para estudar",
      ],
      altamed: [
        "Monta a trilha de cursos",
        "Libera os acessos",
        "Acompanha os vencimentos",
        "Indica quando a prática presencial é necessária",
      ],
    },
  },
  assessoria: {
    titulo: "Uma equipe cuidando da SST o ano inteiro.",
    texto: [
      "Documento pronto não basta: exames vencem, pessoas entram e saem, e o eSocial tem prazo. A assessoria acompanha tudo isso com o seu RH.",
      "Você tem com quem falar, sabe o que está em dia e recebe orientação antes de a pendência virar problema.",
    ],
    sinais: [
      "O RH controla a SST em planilhas",
      "Há eventos de SST atrasados no eSocial",
      "Cada fornecedor cuida de uma parte",
      "A empresa vai passar por auditoria",
    ],
    cartoes: {
      titulo: "O que a assessoria acompanha.",
      texto: "O pacote é montado de acordo com o tamanho e os riscos da sua empresa.",
      itens: [
        [FolderCheck, "Programas e laudos", "PGR, PCMSO e laudos sempre revisados."],
        [AlarmClock, "Vencimentos", "Exames e treinamentos avisados antes do prazo."],
        [Send, "Envios ao eSocial", "Eventos S-2210, S-2220 e S-2240."],
        [Siren, "Acidentes de trabalho", "Orientação sobre a CAT e os próximos passos."],
        [FileCheck2, "Auditorias e fiscalização", "Documentos conferidos e organizados."],
        [Sparkles, "Portal do Cliente", "ASOs, certificados e faturas num só lugar."],
      ],
    },
    partes: {
      foto: desenho("serv-assessoria", "Reunião com gráficos sobre a mesa"),
      empresa: [
        "Avisar admissões e desligamentos",
        "Comunicar acidentes assim que acontecerem",
        "Enviar os documentos que já existem",
        "Indicar uma pessoa de contato",
      ],
      altamed: [
        "Faz o diagnóstico inicial",
        "Organiza documentos e prazos",
        "Transmite os eventos ao eSocial",
        "Acompanha a rotina com o RH",
      ],
    },
  },
};
