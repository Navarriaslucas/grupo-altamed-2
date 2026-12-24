import { createFileRoute } from "@tanstack/react-router";
import { Instagram } from "lucide-react";
import { FaqSst } from "@/components/FaqSst";
import { NewsletterArea } from "@/components/forms/NewsletterArea";
import { InstagramPosts } from "@/components/InstagramPosts";
import { CtaFinal, PageHero } from "@/components/site/Blocos";
import { BlogPrevia, DicionarioPrevia, NavConteudo, NoticiasPrevia } from "@/components/site/Conteudo";
import { desenho } from "@/components/site/Foto";
import { usePaginaPronta, useSite } from "@/components/site/SiteLayout";
import { SstExplica } from "@/components/SstExplica";
import { whatsappNumber } from "@/lib/site-conteudo";
import { cabecalhoDaPagina, INSTAGRAM_URL } from "@/lib/site-seo";

export const Route = createFileRoute("/entenda-sst")({
  staticData: { sitemap: true },
  head: () =>
    cabecalhoDaPagina(
      "Entenda SST: guia, dicionário, notícias e perguntas frequentes | Grupo Altamed",
      "Guia simples de Saúde e Segurança do Trabalho: o que é SST, por que é obrigatória, principais NRs, eSocial e as dúvidas mais comuns das empresas.",
      "/entenda-sst",
    ),
  component: PaginaEntendaSst,
});

function PaginaEntendaSst() {
  usePaginaPronta();
  const { abrirPolitica } = useSite();
  return (
    <>
      <PageHero
        etiqueta="Entenda SST"
        titulo="Saúde e Segurança do Trabalho, sem complicação."
        texto="Um guia em linguagem simples, dicionário de siglas, notícias com link para a fonte e artigos para o seu dia a dia."
        foto={desenho("entenda", "Profissional apresentando os temas de saúde e segurança em um quadro")}
      />
      <NavConteudo />
      <SstExplica whatsapp={whatsappNumber} />
      <DicionarioPrevia />
      <NoticiasPrevia />
      <BlogPrevia />
      <FaqSst whatsapp={whatsappNumber} />
      <section className="section section-reveal insta-section" id="instagram">
        <div className="container">
          <div className="ig-cabeca">
            <div>
              <p className="eyebrow">
                <span /> Instagram
              </p>
              <h2>Acompanhe o dia a dia do Grupo Altamed</h2>
              <p>Dicas de saúde ocupacional, treinamentos em campo e os bastidores da nossa equipe.</p>
            </div>
            <a className="ig-seguir" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              <Instagram size={18} aria-hidden="true" /> @grupoaltamed
            </a>
          </div>
          {/* Com "Aceitar todos" nos cookies os posts já aparecem; sem isso, só link (nada de terceiros na carga inicial) */}
          <InstagramPosts ids={["DfmiggQoJp-", "DfXFr0roCdg", "DehBFb4oPzH", "DeMapwHIPeS", "Ddq8q7QIJZD", "DdY7IKioI2i"]} />
        </div>
      </section>
      <NewsletterArea aoAbrirPolitica={abrirPolitica} />
      <CtaFinal />
    </>
  );
}
