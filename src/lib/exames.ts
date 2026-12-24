/* =============================================================
 * Exames ocupacionais mostrados no site e em quais unidades são feitos.
 * Fonte: agendas de cada unidade no OrkeSSTra. Ao mudar a agenda de uma unidade, mude aqui.
 * REVISÃO TÉCNICA: textos gerais; peça conferência ao time médico ao alterar.
 * ============================================================= */
import {
  Activity,
  Brain,
  Ear,
  Eye,
  HeartPulse,
  PersonStanding,
  Scan,
  Smile,
  Stethoscope,
  TestTube,
  Wind,
} from "lucide-react";
import type { CidadeId } from "./cidades";

const TODAS: readonly CidadeId[] = ["campinas", "sao-paulo", "valinhos"];
const INTERIOR: readonly CidadeId[] = ["campinas", "valinhos"];

export const EXAMES = [
  {
    id: "clinico",
    nome: "Exame clínico",
    texto: "Conversa e avaliação com o médico. Está em todo ASO.",
    icone: Stethoscope,
    unidades: [...TODAS, "blumenau"],
  },
  {
    id: "audiometria",
    nome: "Audiometria",
    texto: "Mede a audição de quem trabalha com ruído.",
    icone: Ear,
    unidades: TODAS,
  },
  {
    id: "acuidade",
    nome: "Acuidade visual",
    texto: "Confere a visão para dirigir, operar máquinas e outras funções.",
    icone: Eye,
    unidades: TODAS,
  },
  {
    id: "espirometria",
    nome: "Espirometria",
    texto: "Avalia a respiração de quem lida com poeira, fumos ou usa respirador.",
    icone: Wind,
    unidades: TODAS,
  },
  {
    id: "ecg",
    nome: "Eletrocardiograma (ECG)",
    texto: "Registra a atividade do coração. Comum em trabalho em altura.",
    icone: HeartPulse,
    unidades: TODAS,
  },
  {
    id: "eeg",
    nome: "Eletroencefalograma (EEG)",
    texto: "Registra a atividade do cérebro. Pedido em atividades críticas.",
    icone: Brain,
    unidades: TODAS,
  },
  {
    id: "laboratorio",
    nome: "Exames de laboratório",
    texto: "Sangue e urina, conforme os riscos de cada função.",
    icone: TestTube,
    unidades: TODAS,
  },
  {
    id: "raio-x",
    nome: "Raio-X de tórax",
    texto: "Acompanha os pulmões de quem trabalha com poeira mineral.",
    icone: Scan,
    unidades: INTERIOR,
  },
  {
    id: "romberg",
    nome: "Teste de Romberg",
    texto: "Avalia o equilíbrio, importante para quem trabalha em altura.",
    icone: PersonStanding,
    unidades: TODAS,
  },
  {
    id: "psicossocial",
    nome: "Avaliação psicossocial",
    texto: "Olha para o bem-estar e a aptidão em atividades de maior risco.",
    icone: Smile,
    unidades: ["sao-paulo"],
  },
] as const satisfies readonly {
  id: string;
  nome: string;
  texto: string;
  icone: typeof Activity;
  unidades: readonly CidadeId[];
}[];

export const examesDaCidade = (id: CidadeId) =>
  EXAMES.filter((e) => (e.unidades as readonly CidadeId[]).includes(id));
