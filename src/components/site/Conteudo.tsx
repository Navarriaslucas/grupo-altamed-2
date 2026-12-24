/* =============================================================
 * Peças de conteúdo: navegação entre as páginas, dicionário, notícias e blog.
 * Usadas em /entenda-sst, /dicionario-sst, /noticias-sst, /blog e /calendario-sst.
 * Textos em src/lib/dicionario.ts, noticias.ts e blog.ts; estilos em src/styles/conteudo.css.
 * ============================================================= */
import { useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookA,
  BookOpen,
  Brain,
  CalendarDays,
  ExternalLink,
  FileCheck2,
  Newspaper,
  PenLine,
  Scale,
  Search,
  TriangleAlert,
} from "lucide-react";
import { ARTIGOS, minutosDeLeitura, type Artigo } from "@/lib/blog";
import { buscarTermos, idDoTermo, TERMOS, type Termo } from "@/lib/dicionario";
import { dataCurta, NOTICIAS, type Noticia } from "@/lib/noticias";
import { desenho, Foto } from "./Foto";
import type { Fundo } from "./Vendas";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

const PAGINAS = [
  { to: "/entenda-sst", rotulo: "Entenda SST", icone: BookOpen },
  { to: "/dicionario-sst", rotulo: "Dicionário", icone: BookA },
  { to: "/noticias-sst", rotulo: "Notícias", icone: Newspaper },
  { to: "/blog", rotulo: "Blog", icone: PenLine },
  { to: "/calendario-sst", rotulo: "Calendário", icone: CalendarDays },
] as const;

/** Atalhos entre as páginas de conteúdo, logo abaixo da abertura. */
export function NavConteudo() {
  return (
    <nav className="nav-conteudo" aria-label="Páginas de conteúdo">
      <div className="container">
        {PAGINAS.map(({ to, rotulo, icone: Icone }) => (
          <Link key={to} to={to} activeProps={{ className: "is-active" }}>
            <Icone size={18} aria-hidden="true" /> {rotulo}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function CampoBusca({
  valor,
  aoMudar,
  rotulo,
  exemplo,
}: {
  valor: string;
  aoMudar: (v: string) => void;
  rotulo: string;
  exemplo: string;
}) {
  return (
    <label className="campo-busca">
      <span>{rotulo}</span>
      <Search size={20} aria-hidden="true" />
      <input
        type="search"
        value={valor}
        onChange={(e) => aoMudar(e.target.value)}
        placeholder={exemplo}
        autoComplete="off"
      />
    </label>
  );
}

export function CartaoTermo({ termo: t, ancora = false }: { termo: Termo; ancora?: boolean }) {
  return (
    <div className="termo" {...(ancora ? { id: idDoTermo(t) } : {})}>
      <dt>
        {t.termo}
        {t.nome && <small>{t.nome}</small>}
      </dt>
      <dd>{t.texto}</dd>
    </div>
  );
}

const MAIS_BUSCADOS = ["ASO", "PCMSO", "PGR", "CAT", "GRO", "Riscos psicossociais"];

/** Prévia do dicionário, com busca na hora. */
export function DicionarioPrevia({ fundo = "tela-suave" }: { fundo?: Fundo }) {
  const [busca, setBusca] = useState("");
  const achados = busca.trim()
    ? buscarTermos(busca)
    : TERMOS.filter((t) => MAIS_BUSCADOS.includes(t.termo));
  return (
    <section
      className={`tela ${fundo} section-reveal`}
      id="dicionario"
      aria-labelledby="dicionario-previa"
    >
      <div className="container">
        <div className="tela-topo">
          <h2 id="dicionario-previa">O que quer dizer essa sigla?</h2>
          <Link className="text-link" to="/dicionario-sst">
            Ver os {TERMOS.length} termos <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <CampoBusca
          valor={busca}
          aoMudar={setBusca}
          rotulo="Buscar no dicionário"
          exemplo="Ex.: ASO, insalubridade, CIPA"
        />
        <p className="busca-aviso" aria-live="polite">
          {achados.length === 0
            ? "Não encontramos esse termo. Tente outra palavra."
            : busca.trim()
              ? `${achados.length} ${achados.length === 1 ? "termo encontrado" : "termos encontrados"}`
              : "Os mais procurados"}
        </p>
        <dl className="termos-grade">
          {achados.slice(0, 6).map((t) => (
            <CartaoTermo key={t.termo} termo={t} />
          ))}
        </dl>
      </div>
    </section>
  );
}

const ICONE_DO_TEMA: Record<Noticia["tema"], typeof Scale> = {
  Normas: Scale,
  eSocial: FileCheck2,
  "Saúde mental": Brain,
  Acidentes: TriangleAlert,
};

export function ListaNoticias({
  itens,
  destaque = false,
}: {
  itens: readonly Noticia[];
  destaque?: boolean;
}) {
  return (
    <ul className={`noticias-grade${destaque ? " com-destaque" : ""}`}>
      {itens.map((n, k) => {
        const Icone = ICONE_DO_TEMA[n.tema];
        return (
          <li key={n.url} className="reveal-item" style={i(k % 3)}>
            <a href={n.url} target="_blank" rel="noopener noreferrer">
              <span className="noticia-topo">
                <span className="icone-turquesa">
                  <Icone size={22} aria-hidden="true" />
                </span>
                <span>
                  <strong>{n.fonte}</strong>
                  <time dateTime={n.data}>{dataCurta(n.data)}</time>
                </span>
              </span>
              <h3>{n.titulo}</h3>
              <p>{n.resumo}</p>
              <span className="noticia-ler">
                Ler na fonte <ExternalLink size={16} aria-hidden="true" />
                <span className="sr-only">(abre em outra aba)</span>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function NoticiasPrevia({ fundo = "" }: { fundo?: Fundo }) {
  return (
    <section
      className={`tela ${fundo} section-reveal`}
      id="noticias"
      aria-labelledby="noticias-previa"
    >
      <div className="container">
        <div className="tela-topo">
          <h2 id="noticias-previa">O que mudou na SST.</h2>
          <Link className="text-link" to="/noticias-sst">
            Ver todas as notícias <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <ListaNoticias itens={NOTICIAS.slice(0, 3)} />
      </div>
    </section>
  );
}

export const fotoDoArtigo = (a: Artigo) => desenho(a.imagem, a.imagemAlt);

export function CartoesArtigos({
  itens,
  destaque = false,
}: {
  itens: readonly Artigo[];
  destaque?: boolean;
}) {
  return (
    <ul className={`artigos-grade${destaque ? " com-destaque" : ""}`}>
      {itens.map((a, k) => (
        <li key={a.slug} className="reveal-item" style={i(k % 3)}>
          <Link to="/blog/$artigo" params={{ artigo: a.slug }}>
            <Foto foto={fotoDoArtigo(a)} decorativa />
            <span className="artigo-cartao">
              <span className="artigo-meta">
                {a.tema} · {minutosDeLeitura(a)} min de leitura
              </span>
              <h3>{a.titulo}</h3>
              <p>{a.resumo}</p>
              <span className="noticia-ler">
                Ler o artigo <ArrowRight size={16} aria-hidden="true" />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function BlogPrevia({ fundo = "tela-media" }: { fundo?: Fundo }) {
  return (
    <section className={`tela ${fundo} section-reveal`} id="blog" aria-labelledby="blog-previa">
      <div className="container">
        <div className="tela-topo">
          <h2 id="blog-previa">Do nosso blog.</h2>
          <Link className="text-link" to="/blog">
            Ver todos os artigos <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <CartoesArtigos itens={ARTIGOS.slice(0, 3)} />
      </div>
    </section>
  );
}
