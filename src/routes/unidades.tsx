import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Cpu, MapPin, MessageCircle, Stethoscope } from "lucide-react";
import { CtaFinal, PageHero } from "@/components/site/Blocos";
import { MapaCobertura } from "@/components/site/MapaCobertura";
import { CampoVan } from "@/components/site/Secoes";
import { linkWhatsapp } from "@/lib/site-conteudo";
import { usePaginaPronta } from "@/components/site/SiteLayout";
import { cabecalhoDaPagina, units } from "@/lib/site-seo";

export const Route = createFileRoute("/unidades")({
  staticData: { sitemap: true },
  head: () =>
    cabecalhoDaPagina(
      "Unidades e atuação nacional | Grupo Altamed",
      "Unidades do Grupo Altamed em Campinas, São Paulo e Valinhos, Operações de Tecnologia em Blumenau e rede credenciada em todos os estados do Brasil.",
      "/unidades",
    ),
  component: PaginaUnidades,
});

function PaginaUnidades() {
  usePaginaPronta();
  return (
    <>
      <PageHero
        etiqueta="Unidades"
        titulo="Perto da sua operação, em todo o Brasil."
        texto="Unidades de atendimento no estado de São Paulo, Operações de Tecnologia em Blumenau e rede credenciada nos 27 estados."
      />
      <section className="section section-reveal unidades-secao" aria-labelledby="unidades-titulo">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">
              <span /> Nossas unidades
            </p>
            <h2 id="unidades-titulo">Onde estamos.</h2>
          </div>
          <div className="unidades-grade">
            {units.map((u, i) => {
              const tecnologia = u.tipo === "tecnologia";
              const Icone = tecnologia ? Cpu : Stethoscope;
              return (
                <article
                  key={u.city}
                  className={`unidade-card reveal-item${tecnologia ? " is-tecnologia" : ""}`}
                  style={{ "--i": i } as CSSProperties}
                >
                  <span className="unidade-icone">
                    <Icone size={26} aria-hidden="true" />
                  </span>
                  <p className="unidade-papel">{u.papel}</p>
                  <h3>{tecnologia ? `Unidade ${u.city}` : u.city}</h3>
                  <p className="unidade-local">
                    <MapPin size={15} aria-hidden="true" /> {u.city} — {u.uf}
                  </p>
                  <p className="unidade-resumo">{u.resumo}</p>
                  <a
                    className="unidade-contato"
                    href={linkWhatsapp(
                      `Olá, falo pelo site do Grupo Altamed (contato de ${u.city}). Gostaria de falar sobre os serviços de SST.`,
                      u.tel.slice(1),
                    )}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={18} aria-hidden="true" />
                    <span>
                      <small>WhatsApp</small>
                      <strong>{u.display}</strong>
                    </span>
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <MapaCobertura />
      <CampoVan />
      <CtaFinal titulo="Sua empresa fica em outra cidade?" texto="Atendemos pela rede credenciada em todos os estados. Conte onde você está." />
    </>
  );
}
