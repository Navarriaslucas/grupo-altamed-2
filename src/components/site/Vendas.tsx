/* =============================================================
 * Seções que ajudam a decidir, reaproveitadas nas páginas: o que muda com a
 * Altamed, onde atendemos, como funciona, fotos da atuação e dúvidas.
 * Os textos só afirmam o que o site já informava. Estilos em src/styles/claro.css.
 * ============================================================= */
import type { CSSProperties, ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Accessibility,
  ArrowRight,
  CalendarClock,
  Check,
  FileClock,
  FileText,
  HardHat,
  HeartPulse,
  LogOut,
  type LucideIcon,
  MapPinned,
  Mountain,
  Plus,
  RotateCcw,
  ShieldCheck,
  Shuffle,
  Siren,
  TriangleAlert,
  UserPlus,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import { comoFunciona } from "@/lib/site-conteudo";
import { desenho, Foto, FOTOS, type FotoSite } from "./Foto";

/** Fundo da faixa: branco (vazio), verde-menta, verde médio ou verde forte (src/styles/faixas.css). */
export type Fundo = "" | "tela-suave" | "tela-media" | "tela-forte";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

const MUDANCAS: readonly [string, string, string][] = [
  [
    "ASO vencido",
    "O colaborador pode ficar fora da escala até refazer o exame.",
    "Acompanhamos os vencimentos e o exame é marcado pelo WhatsApp.",
  ],
  [
    "eSocial incompleto ou atrasado",
    "Dados fora do prazo geram inconsistências e podem gerar penalidades.",
    "Cuidamos dos eventos S-2210, S-2220 e S-2240.",
  ],
  [
    "Treinamento fora da validade",
    "Sem certificado válido, a pessoa não deve executar a atividade.",
    "Treinamos na sua empresa ou online, com controle de vencimentos.",
  ],
  [
    "Um fornecedor para cada coisa",
    "PGR, PCMSO e eSocial deixam de conversar entre si.",
    "Medicina, segurança, treinamentos e assessoria com uma só equipe.",
  ],
];

/** Problema de um lado, o que a Altamed faz do outro. */
export function OQueMuda({ id, titulo = "Quando a SST atrasa, a operação sente.", fundo = "tela-forte" }: { id?: string; titulo?: string; fundo?: Fundo }) {
  return (
    <section {...(id ? { id } : {})} className={`tela ${fundo} section-reveal`} aria-label={titulo}>
      <div className="container muda-grade">
        <div className="muda-lado">
          <h2>{titulo}</h2>
          <p className="tela-texto">Veja o que costuma travar o RH e como nós resolvemos cada ponto.</p>
          <Foto foto={FOTOS.colete} className="foto-marca" />
        </div>
        <ul className="muda-lista">
          {MUDANCAS.map(([problema, risco, solucao], n) => (
            <li key={problema} className="reveal-item" style={i(n)}>
              <div>
                <h3>{problema}</h3>
                <p>{risco}</p>
              </div>
              <p className="muda-solucao">
                <Check size={20} aria-hidden="true" />
                <span>
                  <strong>Com a Altamed</strong>
                  {solucao}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const FORMAS: readonly { foto: FotoSite; titulo: string; texto: string }[] = [
  {
    foto: desenho("na-unidade", "Recepção de uma unidade"),
    titulo: "Na nossa unidade",
    texto: "Atendimento em Campinas, São Paulo, Valinhos e Blumenau, com horário marcado.",
  },
  {
    foto: FOTOS.van,
    titulo: "Dentro da sua empresa",
    texto: "Levamos exames e treinamentos até a sua operação, sem deslocar a equipe.",
  },
  {
    foto: desenho("credenciada", "Clínica credenciada"),
    titulo: "Na rede credenciada",
    texto: "Clínicas parceiras em todos os estados, para quem tem filiais em outras cidades.",
  },
];

/** As três formas de atender, em cartões altos com foto. */
export function FormasDeAtender({ fundo = "" }: { fundo?: Fundo }) {
  return (
    <section className={`tela ${fundo} section-reveal`} aria-labelledby="formas-titulo">
      <div className="container">
        <div className="tela-topo">
          <h2 id="formas-titulo">Três formas de atender a sua equipe.</h2>
          <Link className="text-link" to="/contato">
            Pedir proposta <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="formas-grade">
          {FORMAS.map((f, n) => (
            <article key={f.titulo} className="reveal-item" style={i(n)}>
              <Foto foto={f.foto} decorativa sizes="(max-width: 700px) 92vw, 33vw" />
              <h3>{f.titulo}</h3>
              <p>{f.texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Os quatro passos, com o profissional apontando para eles. */
export function ComoFunciona({ id }: { id?: string }) {
  return (
    <section {...(id ? { id } : {})} className="tela tela-suave section-reveal" aria-labelledby="como-titulo">
      <div className="container como-grade">
        <div className="como-lado">
          <h2 id="como-titulo">Do primeiro contato à empresa em dia.</h2>
          <Foto foto={FOTOS.profissional} decorativa className="como-pessoa" />
        </div>
        <ol className="como-passos">
          {comoFunciona.map(([titulo, texto], n) => (
            <li key={titulo} className="reveal-item" style={i(n)}>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const MOSAICO: readonly [FotoSite, string][] = [
  [FOTOS.campo, "Treinamento prático"],
  [FOTOS.dupla, "Saúde e segurança juntas"],
  [FOTOS.equipe, "Acompanhamento médico"],
  [FOTOS.unidade, "Unidade e unidade móvel"],
  [FOTOS.sala, "Capacitação em sala"],
];

/** Mosaico de fotos da atuação. */
export function Mosaico({ titulo = "O nosso trabalho, de perto." }: { titulo?: string }) {
  return (
    <section className="tela tela-media section-reveal" aria-label={titulo}>
      <div className="container">
        <h2>{titulo}</h2>
        <div className="mosaico">
          {MOSAICO.map(([foto, legenda], n) => (
            <figure key={legenda} className="reveal-item" style={i(n)}>
              <Foto foto={foto} sizes="(max-width: 700px) 92vw, 45vw" />
              <figcaption>{legenda}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export const DUVIDAS_COMERCIAIS: readonly [string, string][] = [
  [
    "Minha empresa é pequena. Preciso disso?",
    "Sim. Empresas menores têm algumas flexibilizações, mas continuam obrigadas a cuidar da saúde e da segurança de quem trabalha. A proposta é feita para o seu porte.",
  ],
  [
    "Vocês atendem na minha cidade?",
    "Temos unidades em Campinas, São Paulo, Valinhos e Blumenau e rede credenciada em todos os estados. Conte onde a sua equipe está e indicamos a melhor forma.",
  ],
  [
    "Dá para fazer os exames na minha empresa?",
    "Sim. Levamos exames ocupacionais e treinamentos até o seu ambiente de trabalho.",
  ],
  [
    "Posso contratar só um serviço?",
    "Pode. Peça a proposta do que precisa agora, como exames, laudos ou um treinamento, e inclua o restante quando fizer sentido.",
  ],
  [
    "Quem envia as informações ao eSocial?",
    "Na assessoria em SST, a nossa equipe cuida dos envios dos eventos S-2210, S-2220 e S-2240.",
  ],
];

/** Perguntas curtas ao lado de uma foto. */
export function Duvidas({
  id,
  titulo = "O que perguntam antes de fechar.",
  itens = DUVIDAS_COMERCIAIS,
  foto = desenho("duvidas", "Duas pessoas conversando, uma pergunta e a outra responde"),
  fundo = "",
}: {
  id?: string;
  titulo?: ReactNode;
  itens?: readonly [string, string][];
  foto?: FotoSite;
  fundo?: Fundo;
}) {
  return (
    <section {...(id ? { id } : {})} className={`tela ${fundo} section-reveal`} aria-labelledby="duvidas-titulo">
      <div className="container duvidas-grade">
        <div>
          <h2 id="duvidas-titulo">{titulo}</h2>
          <div className="duvidas-lista">
            {itens.map(([pergunta, resposta], n) => (
              <details key={pergunta} open={n === 0}>
                <summary>
                  {pergunta} <Plus size={20} aria-hidden="true" />
                </summary>
                <p>{resposta}</p>
              </details>
            ))}
          </div>
        </div>
        <Foto foto={foto} className="foto-marca" />
      </div>
    </section>
  );
}

/**
 * Guia rápido de cada serviço: o que é cada exame, laudo, norma ou evento.
 * REVISÃO TÉCNICA: textos gerais; peça conferência ao time técnico ao alterar.
 */
const GUIAS: Record<string, { titulo: string; foto: FotoSite; itens: readonly [string, string, LucideIcon][] }> = {
  medicina: {
    titulo: "Qual exame fazer, e quando.",
    foto: FOTOS.dupla,
    itens: [
      ["Admissional", "Antes de o colaborador começar a trabalhar. Confirma se ele está apto para a função.", UserPlus],
      ["Periódico", "Durante o contrato: todo ano para quem tem exposição a riscos e, em geral, a cada dois anos para os demais.", CalendarClock],
      ["Retorno ao trabalho", "Antes de voltar, depois de 30 dias ou mais afastado por doença, acidente ou parto.", RotateCcw],
      ["Mudança de risco ocupacional", "Antes de assumir uma atividade com riscos diferentes dos atuais.", Shuffle],
      ["Demissional", "Em até 10 dias do fim do contrato. Pode ser dispensado se houver exame recente; nós conferimos.", LogOut],
    ],
  },
  seguranca: {
    titulo: "Para que serve cada documento.",
    foto: FOTOS.colete,
    itens: [
      ["PGR", "Reúne os riscos da empresa e o plano de ação para controlá-los. É revisto a cada dois anos ou quando algo muda.", ShieldCheck],
      ["LTCAT", "Registra a exposição a agentes nocivos. É a base para a aposentadoria especial e o S-2240.", FileText],
      ["PPP", "Conta o histórico de trabalho e de exposição de cada colaborador. Hoje é eletrônico, a partir do eSocial.", FileClock],
      ["AET", "Avalia a ergonomia: postura, esforço, mobiliário e organização do trabalho.", Accessibility],
      ["Insalubridade e periculosidade", "Laudos que indicam se há direito ao adicional e o que pode reduzir a exposição.", TriangleAlert],
    ],
  },
  treinamentos: {
    titulo: "Os treinamentos mais pedidos.",
    foto: FOTOS.sala,
    itens: [
      ["NR-05 · CIPA", "Prevenção de acidentes e de assédio. Feito a cada nova gestão da comissão.", Users],
      ["NR-06 · EPI", "Uso, guarda e conservação dos equipamentos de proteção. Sempre que houver um EPI novo.", HardHat],
      ["NR-10 · Eletricidade", "Segurança em instalações e serviços elétricos. Reciclagem a cada dois anos.", Zap],
      ["NR-12 · Máquinas", "Operação segura de máquinas. Refeito quando a máquina ou o processo muda.", Wrench],
      ["NR-33 e NR-35", "Espaço confinado, com reciclagem todo ano, e trabalho em altura, a cada dois anos.", Mountain],
    ],
  },
  online: {
    titulo: "Quando o curso online é a melhor escolha.",
    foto: FOTOS.esocial,
    itens: [
      ["Equipe espalhada", "Cada pessoa estuda de onde estiver, a qualquer hora.", MapPinned],
      ["Reciclagem de conteúdo", "Atualize a teoria sem parar a operação inteira.", RotateCcw],
      ["Liderança e gestão", "Desenvolva quem coordena as equipes.", Users],
      ["Quando há prática obrigatória", "Combine com o treinamento presencial; nós orientamos caso a caso.", HardHat],
    ],
  },
  assessoria: {
    titulo: "Os três eventos de SST no eSocial.",
    foto: FOTOS.equipe,
    itens: [
      ["S-2210 · CAT", "Comunica o acidente de trabalho. Prazo: até o primeiro dia útil seguinte e, em caso de morte, na hora.", Siren],
      ["S-2220 · Monitoramento da saúde", "Informa os exames e o ASO de cada colaborador. Prazo: até o dia 15 do mês seguinte ao exame.", HeartPulse],
      ["S-2240 · Condições ambientais", "Informa a exposição a agentes nocivos. Prazo: até o dia 15 do mês seguinte à admissão ou à mudança.", FileText],
    ],
  },
};

export function GuiaServico({ id }: { id: string }) {
  const guia = GUIAS[id];
  if (!guia) return null;
  return (
    <section className="tela tela-guia tela-forte section-reveal" aria-labelledby="guia-titulo">
      <div className="container guia-grade">
        <Foto foto={guia.foto} className="foto-marca" />
        <div>
          <h2 id="guia-titulo">{guia.titulo}</h2>
          <dl>
            {guia.itens.map(([nome, texto, Icone]) => (
              <div key={nome}>
                <dt>
                  <span className="icone-turquesa">
                    <Icone size={20} aria-hidden="true" />
                  </span>
                  {nome}
                </dt>
                <dd>{texto}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
