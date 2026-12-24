import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Cpu, MapPin, MessageCircle, Stethoscope } from "lucide-react";
import { CtaFinal, PageHero } from "@/components/site/Blocos";
import { Foto, FOTOS } from "@/components/site/Foto";
import { MapaCobertura } from "@/components/site/MapaCobertura";
import { Duvidas, FormasDeAtender } from "@/components/site/Vendas";
import { linkWhatsapp } from "@/lib/site-conteudo";
import { usePaginaPronta } from "@/components/site/SiteLayout";
import { cabecalhoDaPagina, units } from "@/lib/site-seo";

import atendimento from "@/assets/blumenau-atendimento.png.asset.json";
import tecnologiaImagem from "@/assets/blumenau-tecnologia.png.asset.json";

export const Route = createFileRoute("/unidades")({
  staticData: { sitemap: true },
  head: () =>
    cabecalhoDaPagina(
      "Unidades e atuação nacional | Grupo Altamed",
      "Unidades do Grupo Altamed em Campinas, São Paulo, Valinhos e Blumenau, com atendimento e tecnologia no mesmo local em Blumenau e rede credenciada em todos os estados do Brasil.",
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
        texto="Unidades de atendimento em São Paulo e Blumenau, Base de Operações de Tecnologia em Blumenau e rede credenciada nos 27 estados."
        foto={FOTOS.unidade}
      />
      <section className="section section-reveal unidades-secao" aria-labelledby="unidades-titulo">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">
              <span /> Nossas unidades
            </p>
            <h2 id="unidades-titulo">Onde estamos.</h2>
            <p>Blumenau: duas operações distintas no mesmo local — Unidade de Atendimento e Base de Operações de Tecnologia.</p>
          </div>
          <div className="unidades-grade">
            {units.map((u, i) => {
              const tecnologia = u.tipo === "tecnologia";
              const Icone = tecnologia ? Cpu : Stethoscope;
              return (
                <article
                  key={u.id}
                  className={`unidade-card reveal-item${tecnologia ? " is-tecnologia" : ""}`}
                  style={{ "--i": i } as CSSProperties}
                >
                  {u.city === "Blumenau" && <figure className="unidade-imagem"><Foto foto={{ src: (tecnologia ? tecnologiaImagem : atendimento).url, w: 1536, h: 1024, larguras: [400, 800], alt: tecnologia ? "Cena ilustrativa de colaboração em tecnologia" : "Cena ilustrativa de atendimento ocupacional" }} reserva={tecnologia ? FOTOS.esocial : FOTOS.equipe} sizes="(max-width: 700px) 90vw, 33vw" /><figcaption>Imagem ilustrativa</figcaption></figure>}
                  <span className="unidade-icone">
                    <Icone size={26} aria-hidden="true" />
                  </span>
                  <p className="unidade-papel">{u.papel}</p>
                  <h3>{u.city === "Blumenau" ? (tecnologia ? "Blumenau — Tecnologia" : "Unidade Blumenau — Atendimento") : u.city}</h3>
                  <p className="unidade-local">
                    <MapPin size={15} aria-hidden="true" /> {u.city} — {u.uf}
                  </p>
                  <p className="unidade-resumo">{u.resumo}</p>
                  <a
                    className="unidade-contato"
                    href={linkWhatsapp(
                      `Olá, falo pelo site do Grupo Altamed (${u.city} — ${u.papel}). Gostaria de falar sobre os serviços de SST.`,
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
      <FormasDeAtender />
      <Duvidas titulo="Antes de levar a sua equipe." foto={FOTOS.equipe} />
      <CtaFinal titulo="Sua empresa fica em outra cidade?" texto="Atendemos pela rede credenciada em todos os estados. Conte onde você está." />
    </>
  );
}
