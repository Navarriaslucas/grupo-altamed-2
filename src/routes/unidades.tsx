import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Cpu, Handshake, MapPin, MessageCircle, Stethoscope } from "lucide-react";
import { CtaFinal, PageHero } from "@/components/site/Blocos";
import { Foto, FOTOS } from "@/components/site/Foto";
import { MapaCobertura } from "@/components/site/MapaCobertura";
import { Duvidas, FormasDeAtender } from "@/components/site/Vendas";
import { brazilStates } from "@/lib/brazil-states";
import { linkWhatsapp } from "@/lib/site-conteudo";
import { usePaginaPronta } from "@/components/site/SiteLayout";
import { cabecalhoDaPagina, units } from "@/lib/site-seo";

import fotoAtendimento from "@/assets/unidades/blumenau-atendimento.jpg";
import fotoTecnologia from "@/assets/unidades/blumenau-tecnologia.jpg";
import fotoCampinas from "@/assets/unidades/campinas.jpg";
import fotoSaoPaulo from "@/assets/unidades/sao-paulo.jpg";
import fotoValinhos from "@/assets/unidades/valinhos.jpg";

// Para trocar uma foto, substitua o arquivo em src/assets/unidades mantendo o nome.
const FOTO_DA_UNIDADE: Record<(typeof units)[number]["id"], string> = {
  "campinas": fotoCampinas,
  "sao-paulo": fotoSaoPaulo,
  "valinhos": fotoValinhos,
  "blumenau-atendimento": fotoAtendimento,
  "blumenau-tecnologia": fotoTecnologia,
};

const BLUMENAU = units.find((u) => u.id === "blumenau-atendimento")!;
const CONTORNO_SC = brazilStates.find((e) => e.uf === "SC")!.d;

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

/** Santa Catarina: atendimento e tecnologia em Blumenau e rede credenciada no estado. */
function SantaCatarina() {
  return (
    <section id="santa-catarina" className="tela tela-suave section-reveal" aria-labelledby="sc-titulo">
      <div className="container sc-grade">
        <svg className="sc-mapa" viewBox="288 461 84 57" role="img" aria-label="Mapa de Santa Catarina com Blumenau marcada">
          <path d={CONTORNO_SC} />
          <circle className="sc-halo" cx="359.1" cy="478.6" r="3.4" />
          <circle className="sc-ponto" cx="359.1" cy="478.6" r="1.5" />
          <text x="354" y="485.5" textAnchor="middle">
            Blumenau
          </text>
        </svg>
        <div>
          <h2 id="sc-titulo">Santa Catarina com base própria em Blumenau.</h2>
          <p className="tela-texto">
            Em Blumenau funcionam, no mesmo local, a nossa unidade de atendimento e a base de tecnologia do grupo.
          </p>
          <ul className="sc-lista">
            <li>
              <Stethoscope size={24} aria-hidden="true" />
              <div>
                <h3>Unidade de atendimento</h3>
                <p>Exames ocupacionais e apoio às empresas da cidade e do estado.</p>
              </div>
            </li>
            <li>
              <Cpu size={24} aria-hidden="true" />
              <div>
                <h3>Base de Operações de Tecnologia</h3>
                <p>De onde cuidamos das operações de tecnologia do grupo.</p>
              </div>
            </li>
            <li>
              <Handshake size={24} aria-hidden="true" />
              <div>
                <h3>Rede credenciada no estado</h3>
                <p>Clínicas parceiras para quem tem equipes em outras cidades catarinenses.</p>
              </div>
            </li>
          </ul>
          <a
            className="button"
            href={linkWhatsapp(
              "Olá, falo pelo site do Grupo Altamed. Minha empresa fica em Santa Catarina e quero uma proposta de SST.",
              BLUMENAU.tel.slice(1),
            )}
            target="_blank"
            rel="noreferrer"
          >
            Falar com Santa Catarina <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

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
            <p>Quatro cidades com estrutura própria e rede credenciada em todos os estados.</p>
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
                  <figure className="unidade-imagem">
                    <Foto
                      foto={{ src: FOTO_DA_UNIDADE[u.id], w: 1200, h: 800, alt: `${u.papel} em ${u.city}` }}
                      sizes="(max-width: 700px) 90vw, 50vw"
                    />
                    {!u.fotoReal && <figcaption>Imagem ilustrativa</figcaption>}
                  </figure>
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
      <SantaCatarina />
      <MapaCobertura />
      <FormasDeAtender />
      <Duvidas titulo="Antes de levar a sua equipe." foto={FOTOS.equipe} />
      <CtaFinal titulo="Sua empresa fica em outra cidade?" texto="Atendemos pela rede credenciada em todos os estados. Conte onde você está." />
    </>
  );
}
