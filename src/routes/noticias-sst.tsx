import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { NewsletterArea } from "@/components/forms/NewsletterArea";
import { PageHero } from "@/components/site/Blocos";
import { BlogPrevia, ListaNoticias, NavConteudo } from "@/components/site/Conteudo";
import { desenho } from "@/components/site/Foto";
import { usePaginaPronta, useSite } from "@/components/site/SiteLayout";
import { NOTICIAS } from "@/lib/noticias";
import { cabecalhoDaPagina } from "@/lib/site-seo";

export const Route = createFileRoute("/noticias-sst")({
  staticData: { sitemap: true },
  head: () =>
    cabecalhoDaPagina(
      "Notícias de SST: normas, eSocial e saúde no trabalho | Grupo Altamed",
      "As principais notícias de Saúde e Segurança do Trabalho, com resumo e link para a fonte oficial: Ministério do Trabalho, eSocial, Fundacentro e Agência Brasil.",
      "/noticias-sst",
    ),
  component: PaginaNoticias,
});

const TEMAS = [...new Set(NOTICIAS.map((n) => n.tema))];

function PaginaNoticias() {
  usePaginaPronta();
  const { abrirPolitica } = useSite();
  const [tema, setTema] = useState("");
  const itens = NOTICIAS.filter((n) => !tema || n.tema === tema);
  return (
    <>
      <PageHero
        etiqueta="Notícias de SST"
        titulo="O que mudou e afeta a sua empresa."
        texto="Um resumo curto de cada notícia e o link para ler tudo na fonte."
        foto={desenho("noticias", "Jornal aberto, megafone e calendário")}
      />
      <NavConteudo />
      <section className="tela tela-suave" aria-label="Lista de notícias">
        <div className="container">
          <div className="filtros" role="group" aria-label="Filtrar por tema">
            {["", ...TEMAS].map((t) => (
              <button key={t} type="button" aria-pressed={tema === t} onClick={() => setTema(t)}>
                {t || "Todas"}
              </button>
            ))}
          </div>
          <ListaNoticias key={tema} itens={itens} destaque={!tema} />
          <p className="cidade-nota">
            Os resumos são nossos. O texto completo pertence a cada fonte.
          </p>
        </div>
      </section>
      <BlogPrevia fundo="" />
      <NewsletterArea aoAbrirPolitica={abrirPolitica} />
    </>
  );
}
