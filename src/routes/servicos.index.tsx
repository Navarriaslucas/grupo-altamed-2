import { useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { RESUMO, ServicosPainel, TEMA, TEMA_PADRAO } from "@/components/ServicosPainel";
import { CtaFinal } from "@/components/site/Blocos";
import { ImagemServico } from "@/components/site/ServicoLayouts";
import { serviceTabs, whatsappNumber } from "@/lib/site-conteudo";
import { Orkesstra } from "@/components/site/Plataforma";
import { Duvidas, FormasDeAtender } from "@/components/site/Vendas";
import { Foto, FOTOS } from "@/components/site/Foto";
import { usePaginaPronta } from "@/components/site/SiteLayout";
import { cabecalhoDaPagina } from "@/lib/site-seo";

export const Route = createFileRoute("/servicos/")({
  staticData: { sitemap: true },
  head: () =>
    cabecalhoDaPagina(
      "Serviços de Saúde e Segurança do Trabalho | Grupo Altamed",
      "Medicina do Trabalho, Segurança do Trabalho, treinamentos de NRs, cursos online e assessoria em SST integrada ao eSocial. Veja o que entregamos em cada área.",
      "/servicos",
    ),
  component: PaginaServicos,
});

function PaginaServicos() {
  usePaginaPronta();
  const [ativo, setAtivo] = useState<string>("medicina");

  // Navegação por setas entre as abas de serviço (padrão ARIA tabs)
  const aoTeclar = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const atual = serviceTabs.findIndex((t) => t.id === ativo);
    let proximo = atual;
    if (event.key === "ArrowRight") proximo = (atual + 1) % serviceTabs.length;
    if (event.key === "ArrowLeft") proximo = (atual - 1 + serviceTabs.length) % serviceTabs.length;
    if (event.key === "Home") proximo = 0;
    if (event.key === "End") proximo = serviceTabs.length - 1;
    const id = serviceTabs[proximo]!.id;
    setAtivo(id);
    document.getElementById(`tab-${id}`)?.focus();
  };

  return (
    <div className="vitrine-servicos">
      <section className="vitrine-abertura"><div className="container vitrine-abertura-grade"><div><p className="eyebrow"><span /> Soluções · Grupo Altamed</p><h1>Prevenção que cuida.<br /><em>Gestão que conecta.</em></h1><p>Da prevenção especializada à gestão contínua e integrada ao eSocial. Tudo o que sua operação precisa em um só lugar.</p><Link className="button" to="/contato">Pedir proposta <ArrowRight size={18} /></Link><div className="vitrine-indice">{serviceTabs.map(s => <Link key={s.id} to="/servicos/$servico" params={{ servico: s.id }}>{s.short} <ArrowRight size={14} /></Link>)}</div></div><div className="vitrine-colagem"><figure className="novo-servico-foto"><Foto foto={FOTOS.dupla} prioridade /></figure><figure className="novo-servico-foto"><Foto foto={FOTOS.colete} prioridade /></figure><span>Saúde · Segurança · Gestão</span></div></div></section>

      <section className="section section-reveal servicos-lista" aria-labelledby="servicos-lista-titulo">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">
              <span /> 5 áreas de atuação
            </p>
            <h2 id="servicos-lista-titulo">Escolha por onde começar.</h2>
          </div>
          <div className="vitrine-grade">
            {serviceTabs.map((s, i) => {
              const Icone = s.icon;
              const t = TEMA[s.id] ?? TEMA_PADRAO;
              return (
                <Link
                  key={s.id}
                  to="/servicos/$servico"
                  params={{ servico: s.id }}
                  className={`vitrine-card vitrine-card-${s.id} reveal-item`}
                  style={{ "--i": i, "--sv-cor": t.cor, "--sv-suave": t.suave } as CSSProperties}
                >
                  <ImagemServico id={s.id} />
                  <div className="vitrine-card-texto"><span className="need-icone">
                    <Icone size={26} aria-hidden={true} />
                  </span>
                  <h3>{s.title}</h3>
                  <p>{RESUMO[s.id]?.paraQuem}</p>
                  <ul className="vitrine-itens">{s.cards.map((c) => <li key={c.title}><Check size={16} aria-hidden="true" /> {c.title}</li>)}</ul>
                  <span className="need-link">
                    Ver detalhes <ArrowRight size={16} aria-hidden="true" />
                  </span></div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-reveal services immersive-services-section vitrine-comparacao" id="servicos">
        <div className="container">
          <div className="section-heading centered light-heading">
            <p className="eyebrow highlight-eyebrow">
              <span /> Compare as áreas
            </p>
            <h2>O que entregamos em cada serviço.</h2>
            <p className="service-slogans" aria-hidden="true">
              <span>Prevenir é cuidar.</span>
              <span>Exame em dia, equipe protegida.</span>
              <span>eSocial sem susto.</span>
              <span>Segurança que vira cultura.</span>
            </p>
          </div>
          <ServicosPainel
            servicos={serviceTabs}
            ativo={ativo}
            aoMudar={setAtivo}
            aoTeclar={aoTeclar}
            whatsapp={whatsappNumber}
          />
        </div>
      </section>
      <FormasDeAtender />
      <Orkesstra />
      <Duvidas />
      <CtaFinal />
    </div>
  );
}
