/* Página de cada cidade (/unidades/campinas, /sao-paulo, /valinhos, /blumenau).
 * Textos em src/lib/cidades.ts; telefone, endereço e horário em src/lib/site-seo.ts. */
import type { CSSProperties } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Clock, Cpu, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { RESUMO } from "@/components/ServicosPainel";
import { ContatoSecao, PageHero } from "@/components/site/Blocos";
import { Foto } from "@/components/site/Foto";
import { usePaginaPronta } from "@/components/site/SiteLayout";
import { Depoimentos, FOTO_DA_UNIDADE, MapaEstado } from "@/components/site/Unidades";
import { Duvidas, DUVIDAS_COMERCIAIS, FormasDeAtender } from "@/components/site/Vendas";
import {
  CIDADES,
  cidadePorId,
  mapaDaCidade,
  unidadeDaCidade,
  whatsappDaCidade,
  type Cidade,
} from "@/lib/cidades";
import { serviceTabs } from "@/lib/site-conteudo";
import { cabecalhoDaPagina, jsonLdParaScript, montarJsonLd, SITE_URL } from "@/lib/site-seo";
import { LOGO_URL } from "@/components/site/Logo";

export const Route = createFileRoute("/unidades/$cidade")({
  // As cidades entram no sitemap pela rota sitemap[.]xml.ts
  staticData: { sitemap: false },
  loader: ({ params }) => {
    if (!cidadePorId(params.cidade)) throw notFound();
    return { id: params.cidade };
  },
  head: ({ params }) => {
    const c = cidadePorId(params.cidade);
    if (!c)
      return {
        meta: [
          { title: "Unidade não encontrada | Grupo Altamed" },
          { name: "robots", content: "noindex" },
        ],
      };
    const dados = montarJsonLd(`${SITE_URL}${LOGO_URL}`);
    const pagina = `${SITE_URL}/unidades/${c.id}`;
    return {
      ...cabecalhoDaPagina(
        `Medicina do Trabalho em ${c.nome} (${c.uf}) | Grupo Altamed`,
        `Exame admissional, periódico e demissional, PGR, PCMSO e treinamentos em ${c.nome}. Fale com a unidade do Grupo Altamed pelo WhatsApp e peça a sua proposta.`,
        `/unidades/${c.id}`,
      ),
      // Dados para o Google: o grupo e só esta unidade
      scripts: [
        {
          type: "application/ld+json",
          children: jsonLdParaScript({
            ...dados,
            "@graph": dados["@graph"].filter(
              (n) => n["@type"] === "Organization" || n.url === pagina,
            ),
          }),
        },
      ],
    };
  },
  component: PaginaCidade,
  notFoundComponent: () => (
    <PageHero
      etiqueta="Unidades"
      titulo="Não encontramos esta unidade."
      texto="Veja as cidades em que temos estrutura própria."
    >
      <Link className="button" to="/unidades">
        Ver todas as unidades <ArrowRight size={18} />
      </Link>
    </PageHero>
  ),
});

function PaginaCidade() {
  usePaginaPronta();
  const c = cidadePorId(Route.useParams().cidade) ?? CIDADES[0];
  const u = unidadeDaCidade(c);
  return (
    <>
      <section className="page-hero com-foto">
        <div className="container page-hero-inner">
          <div>
            <p className="eyebrow">
              <span /> Unidade {c.nome} · {c.uf}
            </p>
            <h1>{c.titulo}</h1>
            <p className="page-hero-texto">{c.texto}</p>
            <div className="page-hero-acoes">
              <a className="button" href="#contato">
                Pedir proposta em {c.nome} <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a
                className="abertura-whats"
                href={whatsappDaCidade(c)}
                data-unidade={c.id}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} aria-hidden="true" /> {u.display}
              </a>
            </div>
          </div>
          <figure className="cidade-foto">
            <Foto
              foto={{
                src: FOTO_DA_UNIDADE[u.id],
                w: 1200,
                h: 800,
                alt: `Unidade do Grupo Altamed em ${c.nome}`,
              }}
              prioridade
              className="foto-marca"
            />
            {!u.fotoReal && <figcaption>Imagem ilustrativa</figcaption>}
          </figure>
        </div>
      </section>

      <ServicosNaCidade cidade={c} />
      <ComoChegar cidade={c} />
      <FormasDeAtender />
      <Depoimentos cidade={c.id} />
      <Duvidas
        titulo={`Dúvidas de quem está em ${c.nome}.`}
        itens={[
          [c.pergunta[0], c.pergunta[1]],
          ...DUVIDAS_COMERCIAIS.filter(([p]) => !p.includes("minha cidade")),
        ]}
      />
      <ContatoSecao key={c.id} unidade={c.id} />
    </>
  );
}

function ServicosNaCidade({ cidade: c }: { cidade: Cidade }) {
  return (
    <section className="tela tela-suave section-reveal" aria-labelledby="cidade-servicos">
      <div className="container">
        <div className="tela-topo">
          <h2 id="cidade-servicos">O que a sua empresa resolve em {c.nome}.</h2>
          <Link className="text-link" to="/exame-admissional">
            Preciso de um exame admissional <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <ul className="cidade-servicos">
          {serviceTabs.map((s, n) => {
            const Icone = s.icon;
            return (
              <li key={s.id} className="reveal-item" style={{ "--i": n } as CSSProperties}>
                <Link to="/servicos/$servico" params={{ servico: s.id }}>
                  <Icone size={26} aria-hidden="true" />
                  <strong>{s.title}</strong>
                  <span>{RESUMO[s.id]?.linha}</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function ComoChegar({ cidade: c }: { cidade: Cidade }) {
  const u = unidadeDaCidade(c);
  const mapa = mapaDaCidade(c);
  return (
    <section className="tela tela-forte section-reveal" aria-labelledby="cidade-local">
      <div className="container sc-grade">
        <MapaEstado cidade={c} />
        <div>
          <h2 id="cidade-local">A unidade de {c.nome}.</h2>
          <ul className="sc-lista">
            <li>
              <MapPin size={24} aria-hidden="true" />
              <div>
                <h3>{u.endereco || `${c.nome}, ${c.estado}`}</h3>
                <p>
                  {u.endereco
                    ? `${c.nome}, ${c.estado}`
                    : "Peça o endereço e a melhor rota pelo WhatsApp da unidade."}
                </p>
              </div>
            </li>
            <li>
              <Clock size={24} aria-hidden="true" />
              <div>
                <h3>{u.horario || "Atendimento com horário marcado"}</h3>
                <p>
                  {u.horario
                    ? "Com horário marcado."
                    : "Combine o melhor dia e horário com a equipe."}
                </p>
              </div>
            </li>
            <li>
              <Phone size={24} aria-hidden="true" />
              <div>
                <h3>{u.display}</h3>
                <p>WhatsApp da unidade.</p>
              </div>
            </li>
            {c.id === "blumenau" && (
              <li>
                <Cpu size={24} aria-hidden="true" />
                <div>
                  <h3>Base de Operações de Tecnologia</h3>
                  <p>Funciona no mesmo local e cuida das operações de tecnologia do grupo.</p>
                </div>
              </li>
            )}
          </ul>
          <p className="cidade-proximas">
            <strong>Perto de você:</strong> {c.proximas.join(", ")}.
          </p>
          <div className="page-hero-acoes">
            <a
              className="button"
              href={whatsappDaCidade(c)}
              data-unidade={c.id}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" /> Falar com esta unidade
            </a>
            {mapa && (
              <a className="text-link" href={mapa} target="_blank" rel="noopener noreferrer">
                <Navigation size={16} aria-hidden="true" /> Abrir no mapa
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
