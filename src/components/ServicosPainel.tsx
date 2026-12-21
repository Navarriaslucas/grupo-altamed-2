/* =============================================================
 * Nossos serviços: seletor (5 cartões) + painel com layout PRÓPRIO por serviço.
 *  - Medicina: ficha de exames com marcações e quadro dos tipos de exame.
 *  - Segurança: tiras de risco com as normas e o mapa de riscos (cores).
 *  - Treinamentos: selos de NR e o certificado.
 *  - Cursos online: janela de curso com módulos e barra de progresso.
 *  - Assessoria: trilha de 5 etapas e os eventos do eSocial.
 * Os textos de cada serviço (título, entregas) vêm do index; o visual é daqui.
 * ============================================================= */
import type { ComponentType, CSSProperties, KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  CalendarCheck,
  Check,
  ClipboardList,
  FileCheck2,
  Laptop,
  Mail,
  MessageCircle,
  PlayCircle,
  ScanSearch,
  ShieldAlert,
  Stethoscope,
} from "lucide-react";

type Icone = ComponentType<{ size?: number; "aria-hidden"?: boolean }>;
export type Servico = {
  id: string;
  short: string;
  title: string;
  subtitle: string;
  intro: string;
  icon: Icone;
  cards: readonly { title: string; desc: string; icon: Icone }[];
  buttonText?: string;
  buttonLink?: string;
};

export const RESUMO: Record<string, { linha: string; paraQuem: string }> = {
  medicina: { linha: "Exames, ASO e acompanhamento médico", paraQuem: "Empresas que precisam de exames admissionais, periódicos e demissionais em dia." },
  seguranca: { linha: "Programas, laudos e prevenção de riscos", paraQuem: "Empresas que precisam de PGR, PCMSO, laudos e adequação às NRs." },
  treinamentos: { linha: "Capacitações obrigatórias das NRs", paraQuem: "Equipes que precisam de certificados válidos para trabalhar com segurança." },
  online: { linha: "Cursos para fazer no seu ritmo", paraQuem: "Quem quer capacitar muita gente sem tirar todos da operação ao mesmo tempo." },
  assessoria: { linha: "Gestão contínua e eSocial", paraQuem: "RH e DP que querem uma equipe cuidando de toda a rotina de SST." },
};

export const TEMA_PADRAO = { cor: "#0b6769", suave: "#e4f1ee" };
export const TEMA: Record<string, { cor: string; suave: string }> = {
  medicina: { cor: "#0b6769", suave: "#e4f1ee" },
  seguranca: { cor: "#1f6b4f", suave: "#e2f0e8" },
  treinamentos: { cor: "#0f6a85", suave: "#e1eff4" },
  online: { cor: "#2c5f7c", suave: "#e3edf3" },
  assessoria: { cor: "#3d7440", suave: "#e6f0e3" },
};

/* ---------- visuais próprios ---------- */
function VisualMedicina() {
  const exames = ["Admissional", "Periódico", "Retorno ao trabalho", "Mudança de função", "Demissional"];
  return (
    <div className="sv-ficha" aria-hidden="true">
      <div className="sv-ficha-topo">
        <Stethoscope size={26} />
        <div>
          <strong>Atestado de Saúde Ocupacional</strong>
          <span>ASO · emitido por médico do trabalho</span>
        </div>
      </div>
      <ul>
        {exames.map((e) => (
          <li key={e}>
            <span className="sv-caixa"><Check size={14} /></span>
            {e}
          </li>
        ))}
      </ul>
      <div className="sv-ficha-selo"><BadgeCheck size={18} /> Apto</div>
    </div>
  );
}

function VisualSeguranca() {
  const riscos: [string, string][] = [
    ["Físicos", "#2e7d32"],
    ["Químicos", "#c62828"],
    ["Biológicos", "#8d6e3f"],
    ["Ergonômicos", "#e0a82e"],
    ["Acidentes", "#1565c0"],
  ];
  return (
    <div className="sv-riscos" aria-hidden="true">
      <div className="sv-riscos-titulo"><ShieldAlert size={22} /> Mapa de riscos</div>
      <ul>
        {riscos.map(([nome, cor]) => (
          <li key={nome}>
            <span className="sv-ponto" style={{ background: cor }} />
            {nome}
          </li>
        ))}
      </ul>
      <div className="sv-faixa-nr">NR-01 · GRO e PGR</div>
    </div>
  );
}

function VisualTreinamentos() {
  const nrs = ["NR-35", "NR-10", "NR-06", "NR-05", "NR-33", "NR-12"];
  return (
    <div className="sv-selos" aria-hidden="true">
      <div className="sv-selos-grade">
        {nrs.map((n) => (
          <span key={n}>{n}</span>
        ))}
      </div>
      <div className="sv-certificado">
        <Award size={30} />
        <div>
          <strong>Certificado</strong>
          <span>com validade conforme a NR</span>
        </div>
      </div>
    </div>
  );
}

function VisualOnline() {
  const modulos: [string, number][] = [
    ["Módulo 1 · NR-35", 100],
    ["Módulo 2 · NR-10", 65],
    ["Módulo 3 · Liderança", 20],
  ];
  return (
    <div className="sv-janela" aria-hidden="true">
      <div className="sv-janela-barra"><i /><i /><i /><span>plataforma EAD</span></div>
      <div className="sv-janela-corpo">
        <div className="sv-video"><PlayCircle size={40} /></div>
        {modulos.map(([nome, pct]) => (
          <div key={nome} className="sv-modulo">
            <span>{nome}</span>
            <div className="sv-progresso"><b style={{ width: `${pct}%` }} /></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function VisualAssessoria() {
  const passos: [Icone, string][] = [
    [ScanSearch, "Diagnóstico"],
    [ClipboardList, "Programas"],
    [CalendarCheck, "Exames"],
    [FileCheck2, "eSocial"],
    [BadgeCheck, "Monitoramento"],
  ];
  return (
    <ol className="sv-trilha" aria-hidden="true">
      {passos.map(([Icone, nome], i) => (
        <li key={nome}>
          <span className="sv-trilha-n">{i + 1}</span>
          <Icone size={22} />
          <strong>{nome}</strong>
        </li>
      ))}
    </ol>
  );
}

export const VISUAIS: Record<string, () => React.ReactElement> = {
  medicina: VisualMedicina,
  seguranca: VisualSeguranca,
  treinamentos: VisualTreinamentos,
  online: VisualOnline,
  assessoria: VisualAssessoria,
};

export function ServicosPainel({
  servicos,
  ativo,
  aoMudar,
  aoTeclar,
  whatsapp,
}: {
  servicos: readonly Servico[];
  ativo: string;
  aoMudar: (id: string) => void;
  aoTeclar: (e: KeyboardEvent<HTMLDivElement>) => void;
  whatsapp: string;
}) {
  const s = servicos.find((x) => x.id === ativo) ?? servicos[0]!;
  const tema = TEMA[s.id] ?? TEMA_PADRAO;
  const Visual = VISUAIS[s.id] ?? VisualMedicina;
  const IconeServico = s.icon;
  const estilo = { "--sv-cor": tema.cor, "--sv-suave": tema.suave } as CSSProperties;

  return (
    <>
      <div className="service-tabs service-cards-nav" role="tablist" aria-label="Serviços" onKeyDown={aoTeclar}>
        {servicos.map((tab) => {
          const TabIcon = tab.icon;
          const t = TEMA[tab.id] ?? TEMA_PADRAO;
          return (
            <button
              type="button"
              key={tab.id}
              id={`tab-${tab.id}`}
              role="tab"
              aria-selected={ativo === tab.id}
              aria-controls="service-panel"
              tabIndex={ativo === tab.id ? 0 : -1}
              className={`service-tab-btn ${ativo === tab.id ? "active" : ""}`}
              style={{ "--sv-cor": t.cor, "--sv-suave": t.suave } as CSSProperties}
              onClick={() => aoMudar(tab.id)}
            >
              <span className="service-tab-icon"><TabIcon size={22} /></span>
              <span className="service-tab-name">{tab.short}</span>
              <span className="service-tab-line">{RESUMO[tab.id]?.linha}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id="service-panel"
        aria-labelledby={`tab-${ativo}`}
        key={ativo}
        className={`sv-painel sv-${s.id}`}
        style={estilo}
      >
        <div className="sv-painel-cabeca">
          <span className="sv-painel-icone"><IconeServico size={30} /></span>
          <div>
            <h3>{s.title}</h3>
            <p className="sv-painel-sub">{s.subtitle}</p>
          </div>
        </div>

        <div className="sv-painel-corpo">
          <div className="sv-painel-texto">
            <p className="sv-intro">{s.intro}</p>
            <p className="sv-paraquem"><strong>Para quem é:</strong> {RESUMO[s.id]?.paraQuem}</p>
            <ul className="sv-entregas">
              {s.cards.map((c) => {
                const I = c.icon;
                return (
                  <li key={c.title}>
                    <span className="sv-entrega-icone"><I size={20} aria-hidden /></span>
                    <div>
                      <strong>{c.title}</strong>
                      <span>{c.desc}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="sv-painel-visual"><Visual /></div>
        </div>

        <div className="sv-painel-acoes">
          <Link to="/contato" search={{ servico: s.id }} className="button sv-cta">
            <Mail size={18} /> Solicitar proposta de {s.short} <ArrowRight size={18} />
          </Link>
          <Link to="/servicos/$servico" params={{ servico: s.id }} className="sv-link">
            Ver tudo sobre {s.short} <ArrowRight size={16} />
          </Link>
          <a
            className="sv-link"
            href={`https://wa.me/${whatsapp}?text=Olá,%20gostaria%20de%20solicitar%20uma%20proposta%20comercial%20para%20o%20serviço:%20${encodeURIComponent(s.title)}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={16} /> ou chame no WhatsApp
          </a>
          {s.buttonText && s.buttonLink && (
            <a className="sv-link" href={s.buttonLink} target="_blank" rel="noopener noreferrer">
              <Laptop size={16} /> {s.buttonText}
            </a>
          )}
        </div>
      </div>
    </>
  );
}
