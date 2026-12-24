import { createFileRoute } from "@tanstack/react-router";
import { CalendarioSst } from "@/components/CalendarioSst";
import { CtaFinal, PageHero } from "@/components/site/Blocos";
import { ANO_CALENDARIO, FILTROS, hojeEmBrasilia, mesEmDestaque, mesValido, type FiltroCalendario } from "@/lib/calendario-sst-2027";
import { NavConteudo } from "@/components/site/Conteudo";
import { desenho } from "@/components/site/Foto";
import { FormasDeAtender } from "@/components/site/Vendas";
import { usePaginaPronta } from "@/components/site/SiteLayout";
import { cabecalhoDaPagina } from "@/lib/site-seo";

export const Route = createFileRoute("/calendario-sst")({
  staticData: { sitemap: true },
  // Mês e filtro ficam na URL para o link poder ser compartilhado
  validateSearch: (search: Record<string, unknown>): { mes?: number; filtro?: FiltroCalendario } => {
    const mes = mesValido(search["mes"], 0);
    const filtro = FILTROS.find((f) => f === search["filtro"]);
    return { ...(mes ? { mes } : {}), ...(filtro && filtro !== "todos" ? { filtro } : {}) };
  },
  head: () =>
    cabecalhoDaPagina(
      `Calendário SST ${ANO_CALENDARIO}: campanhas e datas de saúde e segurança | Grupo Altamed`,
      "Calendário interativo de 2027 com as campanhas de cada mês (Janeiro Branco, Abril Verde, Setembro Amarelo e mais), datas de saúde e segurança do trabalho e feriados.",
      "/calendario-sst",
    ),
  component: PaginaCalendario,
});

function PaginaCalendario() {
  usePaginaPronta();
  const busca = Route.useSearch();
  const navigate = Route.useNavigate();
  const mes = busca.mes ?? mesEmDestaque(hojeEmBrasilia()).mes;
  const filtro = busca.filtro ?? "todos";
  return (
    <>
      <PageHero
        etiqueta={`Calendário ${ANO_CALENDARIO}`}
        titulo="Saúde e segurança do trabalho ao longo do ano."
        texto="As campanhas de cada mês, uma ideia de ação para a sua empresa, as datas de saúde e segurança e os feriados nacionais. Escolha um mês e toque nos dias marcados."
        foto={desenho("calendario", "Calendário com datas marcadas")}
      />
      <NavConteudo />
      <section className="section cal-secao" aria-label={`Calendário SST ${ANO_CALENDARIO}`}>
        <div className="container">
          <CalendarioSst
            mes={mes}
            filtro={filtro}
            aoMudar={(novo) =>
              navigate({
                to: ".",
                search: (prev) => {
                  const f = novo.filtro ?? prev.filtro;
                  return { mes: novo.mes ?? mes, ...(f && f !== "todos" ? { filtro: f } : {}) };
                },
                replace: true,
                resetScroll: false,
              })
            }
          />
        </div>
      </section>
      <FormasDeAtender />
      <CtaFinal
        titulo="Quer levar essas campanhas para a sua empresa?"
        texto="Nossa equipe organiza palestras, ações de saúde e treinamentos ao longo do ano."
        mensagemWhats="Olá, vi o Calendário SST 2027 no site e gostaria de fazer as campanhas na minha empresa."
      />
    </>
  );
}
