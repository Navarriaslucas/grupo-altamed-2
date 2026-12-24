/* =============================================================
 * Peças das unidades, usadas no início, em /unidades, nas páginas de cidade e em
 * /exame-admissional: fotos, cartões das cidades, mapa do estado e depoimentos.
 * Estilos em src/styles/faixas.css.
 * ============================================================= */
import type { CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, MessageCircle, Quote } from "lucide-react";
import { brazilStates } from "@/lib/brazil-states";
import { CIDADES, unidadeDaCidade, whatsappDaCidade, type Cidade } from "@/lib/cidades";
import { depoimentos } from "@/lib/depoimentos";
import type { units } from "@/lib/site-seo";
import { Foto } from "./Foto";

import fotoAtendimento from "@/assets/unidades/blumenau-atendimento.jpg";
import fotoTecnologia from "@/assets/unidades/blumenau-tecnologia.jpg";
import fotoCampinas from "@/assets/unidades/campinas.jpg";
import fotoSaoPaulo from "@/assets/unidades/sao-paulo.jpg";
import fotoValinhos from "@/assets/unidades/valinhos.jpg";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

// Para trocar uma foto, substitua o arquivo em src/assets/unidades mantendo o nome.
export const FOTO_DA_UNIDADE: Record<(typeof units)[number]["id"], string> = {
  campinas: fotoCampinas,
  "sao-paulo": fotoSaoPaulo,
  valinhos: fotoValinhos,
  "blumenau-atendimento": fotoAtendimento,
  "blumenau-tecnologia": fotoTecnologia,
};

/** Cartões das quatro cidades: foto, telefone, página da cidade e WhatsApp próprio. */
export function CartoesCidades({ assunto }: { assunto?: string }) {
  return (
    <ul className="cidades-grade">
      {CIDADES.map((c, n) => {
        const u = unidadeDaCidade(c);
        return (
          <li key={c.id} className="cidade-cartao reveal-item" style={i(n)}>
            <Link to="/unidades/$cidade" params={{ cidade: c.id }} className="cidade-abrir">
              <Foto
                foto={{ src: FOTO_DA_UNIDADE[u.id], w: 1200, h: 800, alt: `Unidade de ${c.nome}` }}
                decorativa
                sizes="(max-width: 700px) 92vw, 25vw"
              />
              <strong>{c.nome}</strong>
              <span>
                <MapPin size={15} aria-hidden="true" /> {u.endereco || c.estado}
              </span>
              <span className="cidade-ver">
                Ver a unidade <ArrowRight size={16} aria-hidden="true" />
              </span>
            </Link>
            <a
              className="cidade-whats"
              href={whatsappDaCidade(c, assunto)}
              data-unidade={c.id}
              target="_blank"
              rel="noreferrer"
              aria-label={`Falar com a unidade de ${c.nome} pelo WhatsApp`}
            >
              <MessageCircle size={18} aria-hidden="true" /> Falar com esta unidade
            </a>
          </li>
        );
      })}
    </ul>
  );
}

const JANELA_DO_ESTADO: Record<Cidade["uf"], string> = {
  SP: "297 368 138 92",
  SC: "288 461 84 57",
};

/** Contorno do estado com a cidade marcada. */
export function MapaEstado({ cidade: c }: { cidade: Cidade }) {
  const estado = brazilStates.find((e) => e.uf === c.uf)!;
  const largura = Number(JANELA_DO_ESTADO[c.uf].split(" ")[2]);
  const { x, y } = c.mapa;
  return (
    <svg
      className="estado-mapa"
      viewBox={JANELA_DO_ESTADO[c.uf]}
      role="img"
      aria-label={`Mapa de ${c.estado} com ${c.nome} marcada`}
    >
      <path d={estado.d} strokeWidth={largura / 160} />
      <circle className="sc-halo" cx={x} cy={y} r={largura / 25} />
      <circle className="sc-ponto" cx={x} cy={y} r={largura / 56} />
      <text x={x - largura / 18} y={y + largura / 80} textAnchor="end" fontSize={largura / 21}>
        {c.nome}
      </text>
    </svg>
  );
}

/** Depoimentos reais (src/lib/depoimentos.ts). Sem nenhum cadastrado, a seção não existe na página. */
export function Depoimentos({ cidade }: { cidade?: Cidade["id"] }) {
  const itens = depoimentos
    .filter((d) => d.autorizadoEm && (!cidade || d.unidade === cidade))
    .slice(0, 3);
  if (itens.length === 0) return null;
  return (
    <section className="tela section-reveal" aria-labelledby="depoimentos-titulo">
      <div className="container">
        <h2 id="depoimentos-titulo">Quem já é cliente conta.</h2>
        <div className="depoimentos-grade">
          {itens.map((d, n) => (
            <figure key={d.nome + d.empresa} className="reveal-item" style={i(n)}>
              <Quote size={28} aria-hidden="true" />
              <blockquote>{d.texto}</blockquote>
              <figcaption>
                <strong>{d.nome}</strong>
                {d.cargo}, {d.empresa}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
