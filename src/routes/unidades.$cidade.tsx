/* Página de cada cidade (/unidades/campinas, /sao-paulo, /valinhos, /blumenau).
 * Textos em src/lib/cidades.ts; telefone, endereço e horário em src/lib/site-seo.ts. */
import { useState, type CSSProperties } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowRight,
  BellRing,
  CalendarCheck,
  Check,
  CircleHelp,
  Clock,
  Cpu,
  FileText,
  Glasses,
  GraduationCap,
  IdCard,
  MapPin,
  MapPinned,
  MessageCircle,
  Navigation,
  Phone,
  Utensils,
} from "lucide-react";
import { RESUMO } from "@/components/ServicosPainel";
import { ContatoSecao, PageHero } from "@/components/site/Blocos";
import { Foto } from "@/components/site/Foto";
import { RedeNaCidade } from "@/components/site/Rede";
import { CartoesIcone } from "@/components/site/ServicoExplica";
import { usePaginaPronta } from "@/components/site/SiteLayout";
import { Depoimentos, FOTO_DA_UNIDADE, MapaEstado } from "@/components/site/Unidades";
import { Duvidas, DUVIDAS_COMERCIAIS } from "@/components/site/Vendas";
import {
  CIDADES,
  cidadePorId,
  mapaDaCidade,
  unidadeDaCidade,
  whatsappDaCidade,
  type Cidade,
} from "@/lib/cidades";
import { useConsentimento } from "@/lib/consentimento";
import { examesDaCidade } from "@/lib/exames";
import { fotosDaCidade } from "@/lib/unidade-fotos";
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
            {u.endereco && (
              <p className="cidade-endereco">
                <MapPin size={20} aria-hidden="true" /> {u.endereco}, {c.nome} - {c.uf}
              </p>
            )}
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

      <FotosDaUnidade cidade={c} />
      <ComoChegar key={`local-${c.id}`} cidade={c} />
      <WhatsappDaUnidade cidade={c} />
      <ExamesNaCidade cidade={c} />
      <ServicosNaCidade cidade={c} />
      <AntesDeVir cidade={c} />
      <RedeNaCidade key={`rede-${c.id}`} cidade={c} />
      <Depoimentos cidade={c.id} />
      <Duvidas
        fundo="tela-suave"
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

const TIPOS_DE_EXAME = [
  "Admissional",
  "Periódico",
  "Retorno ao trabalho",
  "Mudança de risco",
  "Demissional",
];

function ExamesNaCidade({ cidade: c }: { cidade: Cidade }) {
  const exames = examesDaCidade(c.id);
  // Só o clínico cadastrado = a lista de complementares da unidade ainda não foi confirmada
  const completa = exames.length > 1;
  return (
    <section className="tela tela-suave section-reveal" aria-labelledby="cidade-exames">
      <div className="container">
        <div className="tela-topo">
          <h2 id="cidade-exames">Exames em {c.nome}.</h2>
          <Link className="text-link" to="/exame-admissional">
            Preciso de um exame admissional <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <ul className="tipos-exame" aria-label="Tipos de exame ocupacional">
          {TIPOS_DE_EXAME.map((t) => (
            <li key={t}>
              <Check size={16} aria-hidden="true" /> {t}
            </li>
          ))}
        </ul>
        {completa ? (
          <CartoesIcone itens={exames.map((e) => [e.icone, e.nome, e.texto] as const)} />
        ) : (
          <p className="tela-texto">
            O exame clínico e o ASO são combinados direto com a unidade. Para audiometria, exames de
            laboratório e outros complementares, confirme pelo WhatsApp o que é feito aqui e o que é
            feito na rede credenciada.
          </p>
        )}
        <p className="cidade-nota">
          Os exames de cada pessoa dependem da função e do PCMSO da empresa.
        </p>
      </div>
    </section>
  );
}

function AntesDeVir({ cidade: c }: { cidade: Cidade }) {
  const itens = [
    [IdCard, "Documento com foto", "RG, CNH ou outro documento oficial, com o CPF."],
    [Glasses, "Óculos ou lentes", "Quem usa precisa trazer para o teste de visão."],
    [Utensils, "Preparo dos exames", "Se houver jejum ou descanso do ruído, avisamos na marcação."],
    [
      BellRing,
      "Lembrete no WhatsApp",
      "Marcando pelo Beto, dá para receber um aviso um dia antes.",
    ],
  ] as const;
  return (
    <section className="tela tela-media section-reveal" aria-labelledby="cidade-antes">
      <div className="container">
        <h2 id="cidade-antes">Antes de vir à unidade de {c.nome}.</h2>
        <CartoesIcone itens={itens} />
      </div>
    </section>
  );
}

function ServicosNaCidade({ cidade: c }: { cidade: Cidade }) {
  return (
    <section className="tela section-reveal" aria-labelledby="cidade-servicos">
      <div className="container">
        <div className="tela-topo">
          <h2 id="cidade-servicos">O que a sua empresa resolve em {c.nome}.</h2>
        </div>
        <ul className="cidade-servicos">
          {serviceTabs.map((s, n) => {
            const Icone = s.icon;
            return (
              <li key={s.id} className="reveal-item" style={{ "--i": n } as CSSProperties}>
                <Link to="/servicos/$servico" params={{ servico: s.id }}>
                  <span className="icone-turquesa">
                    <Icone size={24} aria-hidden="true" />
                  </span>
                  <strong>{s.title}</strong>
                  <span>
                    {RESUMO[s.id]?.linha}
                    <small>{s.cards.map((k) => k.title).join(" · ")}</small>
                  </span>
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

/** Galeria: os arquivos de src/assets/unidades/<cidade>/ (ver src/lib/unidade-fotos.ts). */
function FotosDaUnidade({ cidade: c }: { cidade: Cidade }) {
  const fotos = fotosDaCidade(c.id, c.nome);
  if (fotos.length === 0) return null;
  return (
    <section className="tela tela-suave section-reveal" aria-labelledby="cidade-fotos">
      <div className="container">
        <h2 id="cidade-fotos">Conheça a unidade por dentro.</h2>
        <div className={`galeria galeria-${CIDADES.indexOf(c) % 2 ? "b" : "a"}`}>
          {fotos.map((f, n) => (
            <figure key={f.src} className="reveal-item" style={{ "--i": n } as CSSProperties}>
              <Foto foto={f} sizes="(max-width: 700px) 92vw, 50vw" />
              <figcaption>
                {f.legenda}
                {f.ilustrativa && <small>Imagem ilustrativa</small>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const ASSUNTOS = [
  [CalendarCheck, "Marcar um exame", "Quero marcar um exame ocupacional."],
  [FileText, "Pedir uma proposta", "Quero uma proposta para a minha empresa."],
  [GraduationCap, "Contratar um treinamento", "Quero saber sobre treinamentos de NR."],
  [CircleHelp, "Tirar uma dúvida", "Tenho uma dúvida sobre saúde e segurança do trabalho."],
] as const;

/** Atalhos de assunto: a mensagem já chega pronta para a unidade certa. */
function WhatsappDaUnidade({ cidade: c }: { cidade: Cidade }) {
  return (
    <section className="tela section-reveal" aria-labelledby="cidade-whats">
      <div className="container whats-grade">
        <div>
          <h2 id="cidade-whats">Fale com {c.nome} no WhatsApp.</h2>
          <p className="tela-texto">Escolha o assunto. A mensagem já vai pronta para a equipe da unidade.</p>
          <p className="whats-numero">
            <MessageCircle size={26} aria-hidden="true" /> {unidadeDaCidade(c).display}
          </p>
        </div>
        <ul className="whats-assuntos">
          {ASSUNTOS.map(([Icone, rotulo, mensagem]) => (
            <li key={rotulo}>
              <a href={whatsappDaCidade(c, mensagem)} data-unidade={c.id} target="_blank" rel="noreferrer">
                <span className="icone-turquesa">
                  <Icone size={22} aria-hidden="true" />
                </span>
                {rotulo}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ComoChegar({ cidade: c }: { cidade: Cidade }) {
  const u = unidadeDaCidade(c);
  const mapa = mapaDaCidade(c);
  // O Google só é chamado por quem aceitou todos os cookies ou pediu para ver o mapa
  const [pediu, setPediu] = useState(false);
  const consentimento = useConsentimento();
  const verMapa = Boolean(mapa) && (pediu || consentimento === "all");
  return (
    <section className="tela tela-forte section-reveal" aria-labelledby="cidade-local">
      <div className="container sc-grade local-grade">
        {verMapa ? (
          <iframe
            className="cidade-mapa"
            title={`Mapa da unidade de ${c.nome}`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(`${u.endereco}, ${c.nome} - ${c.uf}`)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <div className="mapa-espera">
            <MapaEstado cidade={c} />
            {mapa && (
              <button type="button" className="button" onClick={() => setPediu(true)}>
                <MapPinned size={18} aria-hidden="true" /> Ver no Google Maps
              </button>
            )}
          </div>
        )}
        <div>
          <h2 id="cidade-local">A unidade de {c.nome}.</h2>
          <ul className="sc-lista">
            <li>
              <MapPin size={24} aria-hidden="true" />
              <div>
                <h3>
                  {mapa ? (
                    <a href={mapa} target="_blank" rel="noopener noreferrer">
                      {u.endereco}
                    </a>
                  ) : (
                    `${c.nome}, ${c.estado}`
                  )}
                </h3>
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
              <a
                className="text-link"
                href={mapa.replace("/search/?api=1&query=", "/dir/?api=1&destination=")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Navigation size={16} aria-hidden="true" /> Traçar rota
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
