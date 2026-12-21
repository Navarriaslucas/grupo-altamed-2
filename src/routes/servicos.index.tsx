import { useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { RESUMO, ServicosPainel, TEMA, TEMA_PADRAO } from "@/components/ServicosPainel";
import { CtaFinal, PageHero } from "@/components/site/Blocos";
import { TextoRotativo } from "@/components/TextoRotativo";
import { serviceTabs, whatsappNumber } from "@/lib/site-conteudo";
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
    <>
      <PageHero
        etiqueta="Serviços"
        titulo={
          <>
            Soluções completas para cuidar da sua{" "}
            <TextoRotativo palavras={["empresa.", "equipe.", "operação.", "rotina de SST.", "conformidade."]} />
          </>
        }
        texto="Da prevenção especializada à gestão contínua e integrada ao eSocial. Tudo o que sua operação precisa em um só lugar."
      />

      <section className="section section-reveal servicos-lista" aria-labelledby="servicos-lista-titulo">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">
              <span /> 5 áreas de atuação
            </p>
            <h2 id="servicos-lista-titulo">Escolha por onde começar.</h2>
          </div>
          <div className="need-grid">
            {serviceTabs.map((s, i) => {
              const Icone = s.icon;
              const t = TEMA[s.id] ?? TEMA_PADRAO;
              return (
                <Link
                  key={s.id}
                  to="/servicos/$servico"
                  params={{ servico: s.id }}
                  className="need-card reveal-item"
                  style={{ "--i": i, "--sv-cor": t.cor, "--sv-suave": t.suave } as CSSProperties}
                >
                  <span className="need-icone">
                    <Icone size={26} aria-hidden={true} />
                  </span>
                  <h3>{s.title}</h3>
                  <p>{RESUMO[s.id]?.paraQuem}</p>
                  <span className="need-link">
                    Ver detalhes <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-reveal services immersive-services-section" id="servicos">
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
            servicos={serviceTabs as never}
            ativo={ativo}
            aoMudar={setAtivo}
            aoTeclar={aoTeclar}
            whatsapp={whatsappNumber}
          />
        </div>
      </section>
      <CtaFinal />
    </>
  );
}
