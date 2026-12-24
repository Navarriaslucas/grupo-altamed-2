/**
 * Página inicial do Grupo Altamed (rota "/"), dividida em telas: cada tela tem
 * uma mensagem só e ocupa a altura da janela. Ordem: abertura com os clientes,
 * serviços, Beto (atendimento digital), estrutura, como funciona e proposta.
 * O índice lateral (IndiceTelas) leva de uma tela à outra.
 * As demais páginas ficam em arquivos próprios; cabeçalho e rodapé em
 * src/components/site/SiteLayout.tsx. Estilos das telas em src/styles/telas.css.
 */
import { useEffect, type CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Bell, CalendarCheck, MapPin, MessageCircle, MonitorCheck, UserPlus } from "lucide-react";
import { RESUMO } from "@/components/ServicosPainel";
import { ContatoSecao, Numeros } from "@/components/site/Blocos";
import { ClientesCarrossel } from "@/components/site/ClientesCarrossel";
import { IndiceTelas, type Tela } from "@/components/site/IndiceTelas";
import { usePaginaPronta } from "@/components/site/SiteLayout";
import { LOGO_URL } from "@/components/site/Logo";
import { campanhaDoMes, hojeEmBrasilia, MESES, mesEmDestaque } from "@/lib/calendario-sst-2027";
import { comoFunciona, linkWhatsapp, serviceTabs } from "@/lib/site-conteudo";
import { jsonLdParaScript, montarJsonLd, SITE_URL, srcSetCdn, units } from "@/lib/site-seo";
import betoImg from "../assets/beto-assistente.webp";
import equipeMedica from "../assets/medicina-equipe.webp";
import fieldPhoto from "../assets/treinamento-campo.webp.asset.json";
import mobileUnit from "../assets/altamed-unidade-movel-nova.png.asset.json";

const TELAS: readonly Tela[] = [
  { id: "inicio", rotulo: "Início" },
  { id: "solucoes", rotulo: "Serviços" },
  { id: "beto", rotulo: "Atendimento digital" },
  { id: "estrutura", rotulo: "Estrutura" },
  { id: "como-funciona", rotulo: "Como funciona" },
  { id: "proposta", rotulo: "Proposta" },
];

// Cidades com atendimento, sem repetir Blumenau (duas operações no mesmo local)
const CIDADES = [...new Set(units.map((u) => `${u.city} (${u.uf})`))];

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Grupo Altamed | Saúde Ocupacional e Segurança do Trabalho" },
      { property: "og:title", content: "Grupo Altamed | Saúde Ocupacional e Segurança do Trabalho" },
      {
        property: "og:description",
        content: "Medicina do Trabalho, Segurança, treinamentos e gestão de SST para mais de 1.000 empresas no Brasil.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "description",
        content:
          "Soluções completas em Saúde Ocupacional, Segurança do Trabalho e gestão de SST para mais de 1.000 empresas em todo o Brasil.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    // Dados estruturados (SEO local): Organization + uma unidade por cidade (src/lib/site-seo.ts)
    scripts: [
      {
        type: "application/ld+json",
        children: jsonLdParaScript(montarJsonLd(`${SITE_URL}${LOGO_URL}`)),
      },
    ],
  }),
  component: Index,
});

// Exemplo de atendimento mostrado na tela do Beto (ilustrativo, sem dados de pessoas)
const CONVERSA: readonly ["pessoa" | "beto", string][] = [
  ["pessoa", "Preciso marcar um exame admissional"],
  ["beto", "Claro! Encontrei estes horários na unidade de Campinas. Qual fica melhor?"],
  ["pessoa", "Quinta, às 9h"],
  ["beto", "EXAME MARCADO ✅ Quinta-feira, às 9h. Um dia antes eu envio o lembrete com o preparo."],
];

// O site era uma página única com âncoras. Links antigos (ex.: /#contato) abrem a página nova.
const ANCORAS_ANTIGAS = {
  "contato": { to: "/contato" },
  "servicos": { to: "/servicos" },
  "quem-somos": { to: "/sobre" },
  "diferenciais": { to: "/sobre", hash: "diferenciais" },
  "cobertura": { to: "/unidades", hash: "cobertura" },
  "setores": { to: "/clientes", hash: "setores" },
  "sst": { to: "/entenda-sst" },
  "perguntas": { to: "/entenda-sst", hash: "perguntas" },
  "instagram": { to: "/entenda-sst", hash: "instagram" },
  "newsletter": { to: "/entenda-sst", hash: "newsletter" },
} as const;

function Index() {
  usePaginaPronta();
  const navigate = Route.useNavigate();
  useEffect(() => {
    const ancora = window.location.hash.slice(1);
    if (!(ancora in ANCORAS_ANTIGAS)) return;
    const destino = ANCORAS_ANTIGAS[ancora as keyof typeof ANCORAS_ANTIGAS];
    void navigate({ to: destino.to, ...("hash" in destino ? { hash: destino.hash } : {}), replace: true });
  }, [navigate]);

  const destaque = mesEmDestaque(hojeEmBrasilia());
  const campanha = campanhaDoMes(destaque.mes);

  return (
    <div className="telas">
      <IndiceTelas telas={TELAS} />

      {/* 1. ABERTURA — a promessa, o pedido de proposta e quem já confia */}
      <div id="inicio" className="tela-abertura">
        <section className="abertura" aria-labelledby="abertura-titulo">
          <img
            src={fieldPhoto.url}
            srcSet={srcSetCdn(fieldPhoto.url, [500, 800, 1000])}
            sizes="100vw"
            alt="Equipe com capacetes e cintos de segurança durante um treinamento prático"
            width={1000}
            height={668}
            fetchPriority="high"
            decoding="async"
          />
          <div className="container abertura-conteudo">
            <h1 id="abertura-titulo">Saúde e segurança do trabalho em dia, do exame ao eSocial.</h1>
            <p>
              Exames, programas, laudos e treinamentos com uma só equipe. Há mais de 22 anos ao lado de empresas em todo
              o Brasil.
            </p>
            <div className="abertura-acoes">
              <Link className="button" to="/contato">
                Pedir proposta <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a
                className="abertura-whats"
                href={linkWhatsapp("Olá, gostaria de falar com um especialista do Grupo Altamed.")}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} aria-hidden="true" /> Chamar no WhatsApp
              </a>
            </div>
          </div>
        </section>
        <ClientesCarrossel />
      </div>

      {/* 2. SERVIÇOS — cinco fotos, cada uma leva à página do serviço */}
      <section id="solucoes" className="tela section-reveal" aria-labelledby="solucoes-titulo">
        <div className="container">
          <div className="tela-topo">
            <h2 id="solucoes-titulo">Do que a sua empresa precisa?</h2>
            <Link className="text-link" to="/servicos">
              Comparar os serviços <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="solucoes-grade">
            {serviceTabs.map((s, i) => (
              <Link
                key={s.id}
                to="/servicos/$servico"
                params={{ servico: s.id }}
                className="solucao reveal-item"
                style={{ "--i": i } as CSSProperties}
              >
                <img
                  {...(s.id === "medicina"
                    ? { src: equipeMedica }
                    : { src: s.image, srcSet: srcSetCdn(s.image, [400, 739]) })}
                  sizes="(max-width: 700px) 92vw, 45vw"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <span className="solucao-texto">
                  <strong>{s.title}</strong>
                  <span>{RESUMO[s.id]?.linha}</span>
                </span>
                <ArrowRight size={20} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BETO — o que o cliente ganha no dia a dia */}
      <section id="beto" className="tela tela-escura section-reveal" aria-labelledby="beto-titulo">
        <div className="container beto-tela">
          <div>
            <h2 id="beto-titulo">Exame marcado pelo WhatsApp, sem ligação e sem planilha.</h2>
            <p className="tela-texto">
              O Beto é o assistente de inteligência artificial do Grupo Altamed. Ele atende o seu RH a qualquer hora, e
              a nossa equipe assume a conversa quando for preciso.
            </p>
            <ul className="beto-lista">
              <li>
                <CalendarCheck size={22} aria-hidden="true" />
                <span>
                  <strong>Marca e remarca exames</strong> no melhor dia e horário.
                </span>
              </li>
              <li>
                <Bell size={22} aria-hidden="true" />
                <span>
                  <strong>Lembra um dia antes,</strong> com o preparo de cada exame.
                </span>
              </li>
              <li>
                <UserPlus size={22} aria-hidden="true" />
                <span>
                  <strong>Cadastra funcionários novos</strong> na própria conversa.
                </span>
              </li>
              <li>
                <MonitorCheck size={22} aria-hidden="true" />
                <span>
                  <strong>Tudo no Portal do Cliente:</strong> certificados, faturas e vencimentos de exames.
                </span>
              </li>
            </ul>
            <Link className="button" to="/contato">
              Quero o Beto na minha empresa <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <figure className="beto-conversa">
            <div className="beto-conversa-topo">
              <img src={betoImg} alt="" width={1366} height={768} loading="lazy" decoding="async" />
              <span>
                <strong>Beto</strong>
                <small>Grupo Altamed</small>
              </span>
            </div>
            <ul>
              {CONVERSA.map(([quem, texto], i) => (
                <li key={texto} className={`${quem} reveal-item`} style={{ "--i": i * 3 } as CSSProperties}>
                  {texto}
                </li>
              ))}
            </ul>
            <figcaption>Conversa ilustrativa</figcaption>
          </figure>
        </div>
      </section>

      {/* 4. ESTRUTURA — unidades, van e números */}
      <section id="estrutura" className="tela section-reveal" aria-labelledby="estrutura-titulo">
        <div className="container estrutura-tela">
          <img
            src={mobileUnit.url}
            srcSet={srcSetCdn(mobileUnit.url, [600, 900, 1200])}
            sizes="(max-width: 900px) 92vw, 50vw"
            alt="Van do Grupo Altamed em frente a uma das unidades"
            width={1376}
            height={768}
            loading="lazy"
            decoding="async"
          />
          <div>
            <h2 id="estrutura-titulo">Na nossa unidade ou dentro da sua empresa.</h2>
            <p className="tela-texto">
              Levamos exames e treinamentos até a sua operação. Onde não temos unidade própria, a rede credenciada
              atende a sua equipe.
            </p>
            <ul className="estrutura-cidades">
              {CIDADES.map((c) => (
                <li key={c}>
                  <MapPin size={16} aria-hidden="true" /> {c}
                </li>
              ))}
            </ul>
            <Link className="text-link" to="/unidades">
              Ver unidades e cobertura <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <Numeros />
      </section>

      {/* 5. COMO FUNCIONA — os passos e o que mais o grupo oferece */}
      <section id="como-funciona" className="tela tela-suave section-reveal" aria-labelledby="como-titulo">
        <div className="container">
          <h2 id="como-titulo">Do primeiro contato à empresa em dia.</h2>
          <ol className="etapas">
            {comoFunciona.map(([titulo, texto], i) => (
              <li key={titulo} className="reveal-item" style={{ "--i": i } as CSSProperties}>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </li>
            ))}
          </ol>
          <div className="atalhos">
            <Link to="/calendario-sst" search={{ mes: destaque.mes }}>
              <small>Calendário SST · {MESES[destaque.mes - 1]}</small>
              <strong>{campanha.nome}</strong>
              <span>{campanha.acao}</span>
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
            <Link to="/seja-um-franqueado">
              <small>Expansão do grupo</small>
              <strong>Seja um franqueado</strong>
              <span>Converse com a nossa equipe sobre levar a marca à sua região.</span>
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. PROPOSTA — formulário */}
      <div id="proposta">
        <ContatoSecao />
      </div>
    </div>
  );
}
