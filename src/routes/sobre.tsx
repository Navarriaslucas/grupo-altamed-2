import { createFileRoute } from "@tanstack/react-router";
import { CtaFinal, PageHero } from "@/components/site/Blocos";
import { FOTOS } from "@/components/site/Foto";
import { Diferenciais, Proposito, QuemSomos } from "@/components/site/Secoes";
import { Parceiros } from "@/components/site/Plataforma";
import { ComoFunciona, Mosaico } from "@/components/site/Vendas";
import { usePaginaPronta } from "@/components/site/SiteLayout";
import { cabecalhoDaPagina } from "@/lib/site-seo";

export const Route = createFileRoute("/sobre")({
  staticData: { sitemap: true },
  head: () =>
    cabecalhoDaPagina(
      "Sobre o Grupo Altamed | Mais de 22 anos em Saúde e Segurança do Trabalho",
      "Conheça o Grupo Altamed: mais de 22 anos de mercado, mais de 1.000 empresas atendidas, gestão online integrada ao eSocial, missão, valores e diferenciais.",
      "/sobre",
    ),
  component: PaginaSobre,
});

function PaginaSobre() {
  usePaginaPronta();
  return (
    <>
      <PageHero
        etiqueta="Sobre o Grupo Altamed"
        titulo="Mais de 22 anos cuidando de quem faz as empresas acontecerem."
        texto="Medicina ocupacional, engenharia de segurança e gestão de SST em uma atuação integrada, para empresas de todos os portes."
        foto={FOTOS.capacete}
      />
      <QuemSomos />
      <ComoFunciona />
      <Proposito />
      <Mosaico />
      <Diferenciais />
      <Parceiros />
      <CtaFinal pessoa={false} />
    </>
  );
}
