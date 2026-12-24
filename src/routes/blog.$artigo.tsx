/* Um artigo do blog. Textos em src/lib/blog.ts. */
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ExternalLink, MessageCircle } from "lucide-react";
import { CtaFinal, PageHero } from "@/components/site/Blocos";
import { CartoesArtigos, fotoDoArtigo, NavConteudo } from "@/components/site/Conteudo";
import { Foto } from "@/components/site/Foto";
import { usePaginaPronta } from "@/components/site/SiteLayout";
import { ARTIGOS, artigoPorSlug, minutosDeLeitura } from "@/lib/blog";
import { dataCurta } from "@/lib/noticias";
import { linkWhatsapp, serviceTabs } from "@/lib/site-conteudo";
import { cabecalhoDaPagina, jsonLdParaScript, SITE_URL } from "@/lib/site-seo";

export const Route = createFileRoute("/blog/$artigo")({
  // Os artigos entram no sitemap pela rota sitemap[.]xml.ts
  staticData: { sitemap: false },
  loader: ({ params }) => {
    if (!artigoPorSlug(params.artigo)) throw notFound();
    return { slug: params.artigo };
  },
  head: ({ params }) => {
    const a = artigoPorSlug(params.artigo);
    if (!a)
      return {
        meta: [
          { title: "Artigo não encontrado | Grupo Altamed" },
          { name: "robots", content: "noindex" },
        ],
      };
    return {
      ...cabecalhoDaPagina(`${a.titulo} | Grupo Altamed`, a.resumo, `/blog/${a.slug}`),
      scripts: [
        {
          type: "application/ld+json",
          children: jsonLdParaScript({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: a.titulo,
            description: a.resumo,
            datePublished: a.data,
            inLanguage: "pt-BR",
            mainEntityOfPage: `${SITE_URL}/blog/${a.slug}`,
            author: { "@type": "Organization", name: "Grupo Altamed", url: SITE_URL },
            publisher: { "@type": "Organization", name: "Grupo Altamed", url: SITE_URL },
          }),
        },
      ],
    };
  },
  component: PaginaArtigo,
  notFoundComponent: () => (
    <PageHero
      etiqueta="Blog"
      titulo="Não encontramos este artigo."
      texto="Ele pode ter mudado de endereço."
    >
      <Link className="button" to="/blog">
        Ver todos os artigos <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </PageHero>
  ),
});

function PaginaArtigo() {
  usePaginaPronta();
  const a = artigoPorSlug(Route.useParams().artigo) ?? ARTIGOS[0]!;
  const servico = serviceTabs.find((s) => s.id === a.servico);
  const outros = ARTIGOS.filter((x) => x.slug !== a.slug);
  const inicio = ARTIGOS.indexOf(a) % outros.length;
  const proximos = [...outros.slice(inicio), ...outros.slice(0, inicio)].slice(0, 3);
  return (
    <>
      <NavConteudo />
      <article className="artigo">
        <header className="container artigo-topo">
          <Link className="text-link" to="/blog">
            <ArrowLeft size={16} aria-hidden="true" /> Blog
          </Link>
          <h1>{a.titulo}</h1>
          <p className="artigo-resumo">{a.resumo}</p>
          <p className="artigo-meta">
            {a.tema} · <time dateTime={a.data}>{dataCurta(a.data)}</time> · {minutosDeLeitura(a)}{" "}
            min de leitura · Equipe Grupo Altamed
          </p>
        </header>
        <div className="container">
          <Foto foto={fotoDoArtigo(a)} prioridade className="artigo-capa" />
        </div>
        <div className="container artigo-grade">
          <div className="artigo-texto">
            {a.partes.map((p) => (
              <section key={p.titulo}>
                <h2>{p.titulo}</h2>
                {p.textos.map((t) => (
                  <p key={t}>{t}</p>
                ))}
                {p.lista && (
                  <ul>
                    {p.lista.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            <section className="artigo-fontes">
              <h2>Fontes</h2>
              <ul>
                {a.fontes.map((f) => (
                  <li key={f.url}>
                    <a href={f.url} target="_blank" rel="noopener noreferrer">
                      {f.nome} <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
              <p>Conteúdo informativo. Para o caso da sua empresa, fale com a nossa equipe.</p>
            </section>
          </div>
          <aside className="artigo-lado">
            <h2>Precisa de ajuda com isso?</h2>
            {servico && (
              <p>A nossa área de {servico.title} cuida desse assunto para a sua empresa.</p>
            )}
            {servico && (
              <Link className="button" to="/servicos/$servico" params={{ servico: servico.id }}>
                Ver o serviço <ArrowRight size={18} aria-hidden="true" />
              </Link>
            )}
            <a
              className="text-link"
              href={linkWhatsapp(
                `Olá, li no blog do Grupo Altamed o artigo "${a.titulo}" e gostaria de tirar uma dúvida.`,
              )}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={16} aria-hidden="true" /> Tirar uma dúvida
            </a>
          </aside>
        </div>
      </article>
      <section className="tela tela-suave section-reveal" aria-labelledby="artigo-proximos">
        <div className="container">
          <h2 id="artigo-proximos">Leia também.</h2>
          <CartoesArtigos itens={proximos} />
        </div>
      </section>
      <CtaFinal />
    </>
  );
}
