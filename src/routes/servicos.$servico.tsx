import type { CSSProperties } from "react";
import { createFileRoute, Link, notFound, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { TEMA, TEMA_PADRAO } from "@/components/ServicosPainel";
import { CtaFinal, PageHero } from "@/components/site/Blocos";
import { serviceTabs, servicoDetalhes, servicoPorId } from "@/lib/site-conteudo";
import { FormasDeAtender, GuiaServico } from "@/components/site/Vendas";
import { CartoesServico, PartesServico } from "@/components/site/ServicoExplica";
import { usePaginaPronta } from "@/components/site/SiteLayout";
import { LayoutMedicina, LayoutSeguranca, LayoutTreinamentos, LayoutOnline, LayoutAssessoria, PerguntasServico, OutrosServicos } from "@/components/site/ServicoLayouts";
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
  const tema = TEMA[s.id] ?? TEMA_PADRAO;
  const estilo = { "--sv-cor": tema.cor, "--sv-suave": tema.suave } as CSSProperties;
  const Layout = { medicina: LayoutMedicina, seguranca: LayoutSeguranca, treinamentos: LayoutTreinamentos, online: LayoutOnline, assessoria: LayoutAssessoria }[s.id] ?? LayoutMedicina;
  return <div style={estilo} className={`novo-servico novo-servico-${s.id}`}>
    <Layout s={s} />
    <CartoesServico id={s.id} />
    <GuiaServico id={s.id} />
    <PartesServico id={s.id} />
    {s.id !== "online" && s.id !== "assessoria" && <FormasDeAtender />}
    <PerguntasServico s={s} />
    <OutrosServicos s={s} />
    <CtaFinal titulo={`Precisa de ${s.title}?`} servico={s.id} mensagemWhats={`Olá, gostaria de solicitar uma proposta comercial para o serviço: ${s.title}`} />
  </div>;
}
