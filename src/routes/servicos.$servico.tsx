import type { CSSProperties } from "react";
import { createFileRoute, Link, notFound, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Laptop, Mail, MessageCircle } from "lucide-react";
import { RESUMO, TEMA, TEMA_PADRAO, VISUAIS } from "@/components/ServicosPainel";
import { CtaFinal, PageHero } from "@/components/site/Blocos";
import { linkWhatsapp, serviceTabs, servicoDetalhes, servicoPorId } from "@/lib/site-conteudo";
import { usePaginaPronta } from "@/components/site/SiteLayout";
import { cabecalhoDaPagina } from "@/lib/site-seo";

export const Route = createFileRoute("/servicos/$servico")({
  // As páginas de cada serviço entram no sitemap pela rota sitemap[.]xml.ts
  staticData: { sitemap: false },
  loader: ({ params }) => {
    if (!servicoPorId(params.servico)) throw notFound();
    return { id: params.servico };
  },
  head: ({ params }) => {
    const s = servicoPorId(params.servico);
    if (!s)
      return {
        meta: [{ title: "Serviço não encontrado | Grupo Altamed" }, { name: "robots", content: "noindex" }],
      };
    return cabecalhoDaPagina(`${s.title} | Grupo Altamed`, servicoDetalhes[s.id].descricao, `/servicos/${s.id}`);
  },
  component: PaginaServico,
  notFoundComponent: ServicoNaoEncontrado,
  errorComponent: ErroServico,
});

function ServicoNaoEncontrado() {
  return (
    <PageHero etiqueta="Serviços" titulo="Não encontramos este serviço." texto="Veja todas as áreas em que o Grupo Altamed atua.">
      <Link className="button" to="/servicos">
        Ver todos os serviços <ArrowRight size={18} />
      </Link>
    </PageHero>
  );
}

function ErroServico({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <PageHero etiqueta="Serviços" titulo="Não foi possível abrir esta página." texto="Tente de novo em instantes.">
      <button
        type="button"
        className="button"
        onClick={() => {
          router.invalidate();
          reset();
        }}
      >
        Tentar de novo
      </button>
    </PageHero>
  );
}

function PaginaServico() {
  usePaginaPronta();
  const { servico } = Route.useParams();
  const s = servicoPorId(servico) ?? serviceTabs[0];
  const detalhes = servicoDetalhes[s.id];
  const tema = TEMA[s.id] ?? TEMA_PADRAO;
  const Visual = VISUAIS[s.id];
  const estilo = { "--sv-cor": tema.cor, "--sv-suave": tema.suave } as CSSProperties;
  const outros = serviceTabs.filter((x) => x.id !== s.id);

  return (
    <div style={estilo} className="srv-pagina">
      <PageHero
        etiqueta={
          <>
            <Link to="/servicos">Serviços</Link> · {s.short}
          </>
        }
        titulo={s.title}
        texto={s.subtitle}
      >
        <Link className="button" to="/contato" search={{ servico: s.id }}>
          <Mail size={18} aria-hidden="true" /> Pedir proposta de {s.short}
        </Link>
        <a
          className="page-hero-link"
          href={linkWhatsapp(`Olá, gostaria de solicitar uma proposta comercial para o serviço: ${s.title}`)}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={17} aria-hidden="true" /> ou chame no WhatsApp
        </a>
      </PageHero>

      <section className="section section-reveal srv-detalhe">
        <div className="container srv-grade">
          <div>
            <p className="eyebrow">
              <span /> O que a empresa recebe
            </p>
            <h2>{s.intro}</h2>
            <p className="sv-paraquem">
              <strong>Para quem é:</strong> {RESUMO[s.id]?.paraQuem}
            </p>
            <ul className="sv-entregas srv-entregas">
              {s.cards.map((c, i) => {
                const I = c.icon;
                return (
                  <li key={c.title} className="reveal-item" style={{ "--i": i } as CSSProperties}>
                    <span className="sv-entrega-icone">
                      <I size={20} aria-hidden={true} />
                    </span>
                    <div>
                      <strong>{c.title}</strong>
                      <span>{c.desc}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
            {"buttonLink" in s && (
              <a className="sv-link srv-ead" href={s.buttonLink} target="_blank" rel="noopener noreferrer">
                <Laptop size={16} aria-hidden="true" /> {s.buttonText}
              </a>
            )}
          </div>
          {Visual && (
            <div className="srv-visual">
              <Visual />
            </div>
          )}
        </div>
      </section>

      <section className="section section-reveal srv-passos-secao" aria-labelledby="srv-passos-titulo">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">
              <span /> Como é feito
            </p>
            <h2 id="srv-passos-titulo">Do primeiro contato à rotina em dia.</h2>
          </div>
          <ol className="passos" style={{ "--passos": detalhes.passos.length } as CSSProperties}>
            {detalhes.passos.map(([titulo, texto], i) => (
              <li key={titulo} className="reveal-item" style={{ "--i": i } as CSSProperties}>
                <span className="passo-n">{i + 1}</span>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-reveal srv-faq-secao" aria-labelledby="srv-faq-titulo">
        <div className="container srv-faq">
          <div className="section-heading">
            <p className="eyebrow">
              <span /> Dúvidas comuns
            </p>
            <h2 id="srv-faq-titulo">Perguntas sobre {s.title}.</h2>
            <p>
              Mais respostas em{" "}
              <Link className="srv-faq-link" to="/entenda-sst" hash="perguntas">
                Entenda SST
              </Link>
              .
            </p>
          </div>
          <div className="srv-faq-lista">
            {detalhes.faq.map(([pergunta, resposta], i) => (
              <details key={pergunta} open={i === 0}>
                <summary>
                  {pergunta} <ChevronDown size={18} aria-hidden="true" />
                </summary>
                <p>{resposta}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-reveal srv-outros" aria-labelledby="srv-outros-titulo">
        <div className="container">
          <h2 id="srv-outros-titulo">Outros serviços</h2>
          <div className="srv-outros-grade">
            {outros.map((o) => {
              const I = o.icon;
              return (
                <Link key={o.id} to="/servicos/$servico" params={{ servico: o.id }}>
                  <I size={20} aria-hidden={true} /> {o.title} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CtaFinal
        titulo={`Precisa de ${s.title}?`}
        servico={s.id}
        mensagemWhats={`Olá, gostaria de solicitar uma proposta comercial para o serviço: ${s.title}`}
      />
    </div>
  );
}
