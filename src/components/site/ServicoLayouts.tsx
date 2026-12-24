import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarClock, ChevronDown, Laptop, Mail, MessageCircle } from "lucide-react";
import { RESUMO, VISUAIS } from "@/components/ServicosPainel";
import { desenho, Foto, FOTOS, type FotoSite } from "./Foto";
import { linkWhatsapp, serviceTabs, servicoDetalhes } from "@/lib/site-conteudo";
import { EXPLICA } from "@/lib/servico-explica";
import medicina from "@/assets/blumenau-atendimento.png.asset.json";
import seguranca from "@/assets/servico-seguranca.png.asset.json";
import treinamentos from "@/assets/servico-treinamentos.png.asset.json";
import online from "@/assets/servico-online.png.asset.json";
import assessoria from "@/assets/servico-assessoria.png.asset.json";

type ServicoPagina = (typeof serviceTabs)[number];

export const IMAGENS_SERVICOS: Record<string, { url: string; alt: string }> = {
  medicina: { url: medicina.url, alt: "Cena ilustrativa de atendimento em saúde ocupacional" },
  seguranca: { url: seguranca.url, alt: "Cena ilustrativa de inspeção de segurança em ambiente industrial" },
  treinamentos: { url: treinamentos.url, alt: "Cena ilustrativa de capacitação de uma equipe em segurança" },
  online: { url: online.url, alt: "Cena ilustrativa de aprendizagem em uma plataforma online" },
  assessoria: { url: assessoria.url, alt: "Cena ilustrativa de planejamento e assessoria em SST" },
};

// Usadas só se a foto do serviço não estiver no ar: foto na abertura, ilustração nos cartões (para não repetir)
const RESERVAS: Record<string, FotoSite> = {
  medicina: FOTOS.equipe,
  seguranca: FOTOS.capacete,
  treinamentos: FOTOS.campo,
  online: FOTOS.sala,
  assessoria: FOTOS.esocial,
};

export function ImagemServico({ id, principal = false, className = "" }: { id: string; principal?: boolean; className?: string }) {
  const imagem = IMAGENS_SERVICOS[id] ?? IMAGENS_SERVICOS["medicina"]!;
  return <figure className={`novo-servico-foto ${className}`}>
    <Foto foto={{ src: imagem.url, w: 1536, h: 1024, larguras: [480, 800, 1200, 1536], alt: imagem.alt }} reserva={principal ? (RESERVAS[id] ?? FOTOS.equipe) : desenho(`serv-${id}`, imagem.alt)} prioridade={principal} />
    <figcaption>Imagem ilustrativa</figcaption>
  </figure>;
}

function Acoes({ s }: { s: ServicoPagina }) {
  return <div className="novo-servico-acoes">
    <Link className="button" to="/contato" search={{ servico: s.id }}><Mail size={18} /> Pedir proposta de {s.short} <ArrowRight size={17} /></Link>
    {"buttonLink" in s && <a className="button novo-ead" href={s.buttonLink} target="_blank" rel="noopener noreferrer"><Laptop size={18} /> {s.buttonText}</a>}
    <a className="text-link" href={linkWhatsapp(`Olá, gostaria de solicitar uma proposta comercial para o serviço: ${s.title}`)} target="_blank" rel="noreferrer"><MessageCircle size={17} /> ou chame no WhatsApp</a>
  </div>;
}

function Titulo({ s, children }: { s: ServicoPagina; children?: ReactNode }) {
  return <div className="novo-servico-titulo">
    <p className="eyebrow"><span /><Link to="/servicos">Serviços</Link> · {s.short}</p>
    <h1>{s.title}</h1><p className="novo-servico-subtitulo">{s.subtitle}</p>
    {children}<Acoes s={s} />
  </div>;
}

function Entregas({ s }: { s: ServicoPagina }) {
  return <section className="section section-reveal novo-servico-entregas" aria-labelledby="entregas-titulo">
    <div className="container">
      <div className="novo-servico-intro"><p className="eyebrow"><span /> O que a empresa recebe</p><h2 id="entregas-titulo">{s.intro}</h2><p><strong>Para quem é:</strong> {RESUMO[s.id]?.paraQuem}</p></div>
      <div className="novo-entregas-grade">{s.cards.map((c, i) => { const I = c.icon; return <article key={c.title} className="novo-entrega"><span className="icone-turquesa"><I size={25} aria-hidden /></span><h3>{c.title}</h3><p>{c.desc}</p></article>; })}</div>
    </div>
  </section>;
}

function Etapas({ s }: { s: ServicoPagina }) {
  const detalhes = servicoDetalhes[s.id];
  return <section className="section section-reveal novo-servico-etapas" aria-labelledby="etapas-titulo"><div className="container novo-etapas-corpo">
    <div className="novo-etapas-heading"><p className="eyebrow"><span /> Como é feito</p><h2 id="etapas-titulo">Do primeiro contato à rotina em dia.</h2><p>{s.subtitle}</p></div>
    <ol className="novo-etapas-lista">{detalhes.passos.map(([titulo, texto], i) => <li key={titulo}><span>0{i + 1}</span><div><h3>{titulo}</h3><p>{texto}</p></div></li>)}</ol>
  </div></section>;
}

function Apoio({ s }: { s: ServicoPagina }) {
  const Visual = VISUAIS[s.id];
  if (!Visual) return null;
  return <section className="section section-reveal novo-servico-apoio"><div className="container novo-apoio-corpo"><div><p className="eyebrow"><span /> {s.short} na prática</p><h2>{EXPLICA[s.id].titulo}</h2>{EXPLICA[s.id].texto.map((t) => <p key={t}>{t}</p>)}<div className="sinais"><h3><CalendarClock size={20} aria-hidden /> Está na hora quando</h3><ul>{EXPLICA[s.id].sinais.map((t) => <li key={t}>{t}</li>)}</ul></div>{s.id === "assessoria" && <div className="novo-eventos"><span>S-2210</span><span>S-2220</span><span>S-2240</span></div>}<Acoes s={s} /></div><div className="novo-apoio-visual"><Visual /><small>Representação ilustrativa</small></div></div></section>;
}

export function LayoutMedicina({ s }: { s: ServicoPagina }) {
  return <><section className="novo-servico-abertura medicina-abertura"><div className="container novo-abertura-grade"><Titulo s={s} /><ImagemServico id={s.id} principal /></div></section><Entregas s={s} /><Etapas s={s} /><Apoio s={s} /></>;
}
export function LayoutSeguranca({ s }: { s: ServicoPagina }) {
  return <><section className="novo-servico-abertura seguranca-abertura"><div className="container novo-abertura-grade"><ImagemServico id={s.id} principal /><Titulo s={s} /></div></section><Entregas s={s} /><Apoio s={s} /><Etapas s={s} /></>;
}
export function LayoutTreinamentos({ s }: { s: ServicoPagina }) {
  return <><section className="novo-servico-abertura treinamentos-abertura"><div className="container"><Titulo s={s} /><ImagemServico id={s.id} principal /></div></section><Apoio s={s} /><Entregas s={s} /><Etapas s={s} /></>;
}
export function LayoutOnline({ s }: { s: ServicoPagina }) {
  return <><section className="novo-servico-abertura online-abertura"><div className="container novo-abertura-grade"><Titulo s={s}><p className="novo-online-selo"><Laptop size={18} /> Aprendizagem flexível · Plataforma digital</p></Titulo><div className="novo-online-foto"><ImagemServico id={s.id} principal /><div className="novo-online-nota">Cursos para fazer no seu ritmo <ArrowRight size={18} /></div></div></div></section><Entregas s={s} /><Apoio s={s} /><Etapas s={s} /></>;
}
export function LayoutAssessoria({ s }: { s: ServicoPagina }) {
  return <><section className="novo-servico-abertura assessoria-abertura"><div className="container"><Titulo s={s} /><div className="novo-assessoria-faixa"><p>Gestão inteligente<br /><strong>integrada ao eSocial.</strong></p><ImagemServico id={s.id} principal /></div></div></section><Etapas s={s} /><Entregas s={s} /><Apoio s={s} /></>;
}

export function PerguntasServico({ s }: { s: ServicoPagina }) {
  return <section className="section section-reveal novo-servico-perguntas"><div className="container novo-perguntas-corpo"><div><p className="eyebrow"><span /> Dúvidas comuns</p><h2>Perguntas sobre {s.title}.</h2><p>Mais respostas em <Link className="text-link" to="/entenda-sst" hash="perguntas">Entenda SST</Link>.</p></div><div className="srv-faq-lista">{servicoDetalhes[s.id].faq.map(([pergunta, resposta], i) => <details key={pergunta} open={i === 0}><summary>{pergunta}<ChevronDown size={18} /></summary><p>{resposta}</p></details>)}</div></div></section>;
}

export function OutrosServicos({ s }: { s: ServicoPagina }) {
  return <section className="section section-reveal novo-servico-outros"><div className="container"><p className="eyebrow"><span /> Soluções que se conectam</p><h2>Outros serviços</h2><div className="novo-outros-grade">{serviceTabs.filter(o => o.id !== s.id).map(o => <Link key={o.id} to="/servicos/$servico" params={{ servico: o.id }}><ImagemServico id={o.id} /><strong>{o.title}</strong><span>Ver serviço <ArrowRight size={16} /></span></Link>)}</div></div></section>;
}
