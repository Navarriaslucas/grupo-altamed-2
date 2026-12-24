import { createFileRoute } from "@tanstack/react-router";
import { SetoresPainel } from "@/components/SetoresPainel";
import { CtaFinal, Numeros, PageHero } from "@/components/site/Blocos";
import { ClientesMural } from "@/components/site/ClientesCarrossel";
import { FOTOS } from "@/components/site/Foto";
import { Orkesstra, Parceiros } from "@/components/site/Plataforma";
import { ComoFunciona, OQueMuda } from "@/components/site/Vendas";
import { usePaginaPronta } from "@/components/site/SiteLayout";
import { sectors, whatsappNumber } from "@/lib/site-conteudo";
import { cabecalhoDaPagina } from "@/lib/site-seo";

export const Route = createFileRoute("/clientes")({
  staticData: { sitemap: true },
  head: () =>
    cabecalhoDaPagina(
      "Clientes e setores atendidos | Grupo Altamed",
      "Conheça empresas que confiam a saúde e a segurança do trabalho ao Grupo Altamed e veja como atendemos cada setor, da indústria à educação.",
      "/clientes",
    ),
  component: PaginaClientes,
});

function PaginaClientes() {
  usePaginaPronta();
  return (
    <>
      <PageHero
        etiqueta="Clientes"
        titulo="Quem cuida das pessoas com a gente."
        texto="Da indústria à sala de aula, mais de 1.000 empresas contam com o Grupo Altamed. Estas são algumas delas."
        foto={FOTOS.campo}
      />
      <section className="section section-reveal" aria-label="Clientes do Grupo Altamed">
        <div className="container">
          <ClientesMural />
        </div>
        <Numeros />
      </section>
      <section
        className="section section-reveal partners partners-showcase"
        id="setores"
        aria-labelledby="setores-titulo"
      >
        <div className="container partner-header">
          <h2 id="setores-titulo">Cada setor tem os seus riscos. Qual é o seu?</h2>
          <p>
            Escolha o segmento da sua empresa e veja o que a Saúde e Segurança do Trabalho exige
            dele.
          </p>
        </div>
        <div className="container">
          <SetoresPainel setores={sectors} whatsapp={whatsappNumber} />
        </div>
      </section>
      <ComoFunciona />
      <OQueMuda titulo="O que muda para quem é cliente." />
      <Orkesstra />
      <Parceiros />
      <CtaFinal pessoa={false} titulo="Sua empresa pode ser a próxima." />
    </>
  );
}
