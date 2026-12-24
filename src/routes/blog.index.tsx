import { createFileRoute } from "@tanstack/react-router";
import { NewsletterArea } from "@/components/forms/NewsletterArea";
import { PageHero } from "@/components/site/Blocos";
import { CartoesArtigos, NavConteudo } from "@/components/site/Conteudo";
import { desenho } from "@/components/site/Foto";
import { usePaginaPronta, useSite } from "@/components/site/SiteLayout";
import { ARTIGOS } from "@/lib/blog";
import { cabecalhoDaPagina } from "@/lib/site-seo";

export const Route = createFileRoute("/blog/")({
  staticData: { sitemap: true },
  head: () =>
    cabecalhoDaPagina(
      "Blog de Saúde e Segurança do Trabalho | Grupo Altamed",
      "Artigos curtos e práticos para RH e gestores: eSocial, PGR, PCMSO, exames ocupacionais, CAT, EPI e saúde mental no trabalho.",
      "/blog",
    ),
  component: PaginaBlog,
});

function PaginaBlog() {
  usePaginaPronta();
  const { abrirPolitica } = useSite();
  return (
    <>
      <PageHero
        etiqueta="Blog do Grupo Altamed"
        titulo="SST explicada para quem tem pouco tempo."
        texto="Artigos curtos, com o que fazer na prática e a fonte oficial no fim."
        foto={desenho("blog", "Pessoa escrevendo em um notebook")}
      />
      <NavConteudo />
      <section className="tela tela-suave section-reveal" aria-label="Artigos">
        <div className="container">
          <CartoesArtigos itens={ARTIGOS} destaque />
        </div>
      </section>
      <NewsletterArea aoAbrirPolitica={abrirPolitica} />
    </>
  );
}
