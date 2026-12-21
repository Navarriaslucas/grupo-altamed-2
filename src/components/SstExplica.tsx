/* =============================================================
 * "SST em 5 minutos" (#sst): explicação geral de Saúde e Segurança do
 * Trabalho em linguagem simples — o que é, por que importa, NRs principais,
 * ciclo anual, eSocial e perguntas frequentes.
 *
 * REVISÃO TÉCNICA: texto redigido a partir das normas (CLT cap. V, NR-01, NR-05,
 * NR-06, NR-07, NR-09, NR-10, NR-12, NR-17, NR-18, NR-20, NR-35 e eventos
 * S-2210/S-2220/S-2240 do eSocial). Antes de divulgar, peça conferência ao time
 * técnico (médico do trabalho e engenharia de segurança), principalmente prazos
 * e a vigência dos itens psicossociais da NR-01.
 * ============================================================= */
import type { CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpenCheck,
  CalendarCheck,
  ClipboardList,
  FileCheck2,
  GraduationCap,
  HardHat,
  MessageCircle,
  ScanSearch,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";

const pilares = [
  {
    icon: BookOpenCheck,
    titulo: "O que é SST",
    texto:
      "Saúde e Segurança do Trabalho é o conjunto de normas, programas e hábitos que evitam acidentes e doenças causados pelo trabalho. Ela cuida da pessoa e do ambiente onde ela trabalha.",
  },
  {
    icon: ShieldCheck,
    titulo: "Por que é obrigatória",
    texto:
      "A CLT (capítulo V) e as Normas Regulamentadoras (NRs) exigem que toda empresa com empregados cuide de SST, de acordo com o grau de risco da atividade. Falhas geram multas, interdições e ações trabalhistas.",
  },
  {
    icon: Users,
    titulo: "Quem é responsável",
    texto:
      "A empresa responde por oferecer um ambiente seguro, exames e treinamentos. O trabalhador também tem deveres, como usar os EPIs e seguir as orientações. Uma assessoria especializada divide o trabalho técnico com a empresa.",
  },
];

const normas = [
  ["NR-01", "Gerenciamento de riscos (GRO e PGR): base de todo o programa de SST."],
  ["NR-05", "CIPA: comissão de prevenção de acidentes e de assédio."],
  ["NR-06", "EPI: equipamentos de proteção individual adequados e com CA válido."],
  ["NR-07", "PCMSO: exames médicos e acompanhamento da saúde de cada trabalhador."],
  ["NR-09", "Avaliação de agentes físicos, químicos e biológicos no ambiente."],
  ["NR-10", "Segurança em instalações e serviços com eletricidade."],
  ["NR-12", "Segurança no trabalho em máquinas e equipamentos."],
  ["NR-17", "Ergonomia: adaptar o trabalho às pessoas."],
  ["NR-18", "Segurança na indústria da construção."],
  ["NR-20", "Atividades com inflamáveis e combustíveis."],
  ["NR-35", "Trabalho em altura: treinamento, planejamento e proteção."],
] as const;

const ciclo = [
  { icon: ScanSearch, titulo: "Diagnóstico", texto: "Visita e levantamento dos perigos de cada função e setor." },
  { icon: ClipboardList, titulo: "PGR e laudos", texto: "Inventário de riscos, plano de ação e laudos como LTCAT e AET." },
  { icon: Stethoscope, titulo: "PCMSO e exames", texto: "Exames admissionais, periódicos, de retorno, de mudança de risco e demissionais, com ASO." },
  { icon: GraduationCap, titulo: "Treinamentos", texto: "Capacitações exigidas pelas NRs, com certificado." },
  { icon: FileCheck2, titulo: "eSocial", texto: "Envio dos eventos de SST ao governo no prazo." },
  { icon: CalendarCheck, titulo: "Monitoramento", texto: "Revisão anual, indicadores e renovação de prazos." },
];

const esocial = [
  ["S-2210", "CAT", "Comunicação de acidente de trabalho: até o primeiro dia útil seguinte ao acidente; em caso de morte, imediatamente."],
  ["S-2220", "Monitoramento da saúde", "Envia o resultado dos exames ocupacionais (ASO) de cada trabalhador."],
  ["S-2240", "Condições ambientais", "Informa os agentes nocivos e fatores de risco aos quais o trabalhador está exposto."],
] as const;

export function SstExplica({ whatsapp }: { whatsapp: string }) {

  return (
    <section className="section section-reveal sst-section" id="sst" aria-labelledby="sst-title">
      <div className="container">
        <div className="section-heading centered">
          <p className="eyebrow">
            <span /> SST em 5 minutos
          </p>
          <h2 id="sst-title">Tudo o que sua empresa precisa saber sobre Saúde e Segurança do Trabalho.</h2>
          <p>Um guia direto, sem juridiquês, para entender o que a lei pede e como manter a empresa em dia.</p>
        </div>

        <div className="sst-pilares">
          {pilares.map((p, i) => {
            const Icone = p.icon;
            return (
              <article key={p.titulo} className="sst-pilar reveal-item" style={{ "--i": i } as CSSProperties}>
                <span className="sst-pilar-icon">
                  <Icone size={26} aria-hidden="true" />
                </span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </article>
            );
          })}
        </div>

        <h3 className="sst-subtitulo">
          <HardHat size={22} aria-hidden="true" /> As principais Normas Regulamentadoras
        </h3>
        <div className="sst-normas">
          {normas.map(([nr, texto], i) => (
            <div key={nr} className="sst-norma reveal-item" style={{ "--i": i } as CSSProperties}>
              <strong>{nr}</strong>
              <span>{texto}</span>
            </div>
          ))}
        </div>

        <h3 className="sst-subtitulo">
          <CalendarCheck size={22} aria-hidden="true" /> O ciclo de SST, passo a passo
        </h3>
        <ol className="sst-ciclo">
          {ciclo.map((c, i) => {
            const Icone = c.icon;
            return (
              <li key={c.titulo} className="reveal-item" style={{ "--i": i } as CSSProperties}>
                <span className="sst-ciclo-n">{i + 1}</span>
                <span className="sst-ciclo-icon">
                  <Icone size={22} aria-hidden="true" />
                </span>
                <strong>{c.titulo}</strong>
                <p>{c.texto}</p>
              </li>
            );
          })}
        </ol>

        <div className="sst-esocial">
          <div>
            <h3>
              <FileCheck2 size={22} aria-hidden="true" /> E o eSocial?
            </h3>
            <p>
              Os dados de SST de cada trabalhador precisam chegar ao governo por três eventos principais. Se algo for
              enviado errado ou fora do prazo, a empresa fica exposta.
            </p>
          </div>
          <div className="sst-esocial-eventos">
            {esocial.map(([codigo, nome, texto]) => (
              <div key={codigo} className="sst-evento">
                <span className="sst-evento-codigo">{codigo}</span>
                <strong>{nome}</strong>
                <p>{texto}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="sst-aviso">
          Conteúdo informativo, que não substitui a avaliação técnica da sua empresa. Cada operação tem riscos e prazos
          próprios.
        </p>

        <div className="sst-cta">
          <a
            className="button"
            href={`https://wa.me/${whatsapp}?text=${encodeURIComponent("Olá, li o guia de SST no site e gostaria de conversar com um especialista.")}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} /> Falar com um especialista
          </a>
          <Link className="text-link" to="/servicos">
            Ver nossos serviços <ArrowRight size={16} />
          </Link>
          <a className="text-link" href="#perguntas">
            Perguntas frequentes <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
