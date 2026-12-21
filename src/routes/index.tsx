/**
 * Página inicial do Grupo Altamed (rota "/"): a página que vende.
 * Abertura, prova (números), serviços, como funciona, setores, diferenciais,
 * a van em campo, a campanha do mês e o formulário de proposta.
 * As demais páginas ficam em arquivos próprios; cabeçalho e rodapé em
 * src/components/site/SiteLayout.tsx. Estilos em src/styles.css.
 */
import { useEffect, type CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Lightbulb, Mail, MessageCircle } from "lucide-react";
import { RESUMO, TEMA, TEMA_PADRAO } from "@/components/ServicosPainel";
import { SetoresPainel } from "@/components/SetoresPainel";
import { ContatoSecao, Numeros } from "@/components/site/Blocos";
import { usePaginaPronta } from "@/components/site/SiteLayout";
import { LOGO_URL } from "@/components/site/Logo";
import { CampoVan, Diferenciais } from "@/components/site/Secoes";
import { campanhaDoMes, hojeEmBrasilia, MESES, mesEmDestaque, proximasDatas } from "@/lib/calendario-sst-2027";
import { comoFunciona, linkWhatsapp, sectors, serviceTabs, whatsappNumber } from "@/lib/site-conteudo";
import { jsonLdParaScript, montarJsonLd, SITE_URL, srcSetCdn } from "@/lib/site-seo";
import fieldPhoto from "../assets/treinamento-campo.webp.asset.json";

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

// O site era uma página única com âncoras. Links antigos (ex.: /#contato) abrem a página nova.
const ANCORAS_ANTIGAS = {
  "contato": { to: "/contato" },
  "servicos": { to: "/servicos" },
  "quem-somos": { to: "/sobre" },
  "diferenciais": { to: "/sobre", hash: "diferenciais" },
  "cobertura": { to: "/unidades", hash: "cobertura" },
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

  const hoje = hojeEmBrasilia();
  const destaque = mesEmDestaque(hoje);
  const campanha = campanhaDoMes(destaque.mes);
  const proxima = proximasDatas(hoje, 1, "sst")[0];

  return (
    <>
      {/* ABERTURA — fotografia de treinamento, promessa e pedido de proposta */}
      <section className="hero" aria-labelledby="hero-title">
        <img
          src={fieldPhoto.url}
          srcSet={srcSetCdn(fieldPhoto.url, [500, 800, 1000])}
          sizes="(max-width: 900px) 100vw, 62vw"
          alt="Grupo de profissionais em treinamento de segurança no ambiente industrial"
          width={1000}
          height={668}
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero-shade" />
        <div className="container hero-content">
          <div className="hero-copy">
            <p className="eyebrow">
              <span /> Medicina · Segurança · Treinamentos
            </p>
            <h1 id="hero-title">
              Grupo Altamed.
              <br />
              <em>Saúde e segurança</em> para quem faz sua empresa acontecer.
            </h1>
            <p>
              Há mais de 22 anos, unimos medicina ocupacional, engenharia de segurança e gestão de SST para empresas em
              todo o Brasil.
            </p>
            <div className="hero-specs" aria-label="Principais soluções">
              <div>
                <small>Programas</small>
                <strong>PCMSO & PGR</strong>
              </div>
              <div>
                <small>Laudos</small>
                <strong>LTCAT & AET</strong>
              </div>
              <div>
                <small>Gestão digital</small>
                <strong>eSocial · S-2210 / S-2220 / S-2240</strong>
              </div>
            </div>
            <div className="hero-actions">
              <Link className="button" to="/contato">
                <Mail size={19} /> Pedir proposta
              </Link>
              <a
                className="text-link hero-wa-link"
                href={linkWhatsapp("Olá, gostaria de falar com um especialista do Grupo Altamed.")}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={17} /> ou chame no WhatsApp
              </a>
              <Link className="text-link" to="/servicos">
                Conheça nossas soluções <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PROVA — números do grupo logo abaixo da abertura */}
      <section className="section-reveal prova-secao" aria-label="Grupo Altamed em números">
        <Numeros />
        <p className="container prova-nota">
          Atuação nacional com unidades próprias e rede credenciada · Gestão 100% online e integrada ao eSocial
        </p>
      </section>

      {/* SERVIÇOS — cinco caminhos, cada um com a sua página */}
      <section className="section section-reveal need-secao" aria-labelledby="need-titulo">
        <div className="container">
          <div className="section-heading centered">
            <p className="eyebrow">
              <span /> Nossos serviços
            </p>
            <h2 id="need-titulo">Qual é a sua necessidade?</h2>
            <p>Escolha uma área para ver o que entregamos e pedir a sua proposta.</p>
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
                  <p>{RESUMO[s.id]?.linha}</p>
                  <span className="need-link">
                    Ver detalhes <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="section section-reveal como-secao" aria-labelledby="como-titulo">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">
              <span /> Como funciona
            </p>
            <h2 id="como-titulo">Do primeiro contato à empresa em dia.</h2>
          </div>
          <ol className="passos" style={{ "--passos": comoFunciona.length } as CSSProperties}>
            {comoFunciona.map(([titulo, texto], i) => (
              <li key={titulo} className="reveal-item" style={{ "--i": i } as CSSProperties}>
                <span className="passo-n">{i + 1}</span>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </li>
            ))}
          </ol>
          <p className="como-acao">
            <Link className="button" to="/contato">
              Começar agora <ArrowRight size={18} />
            </Link>
          </p>
        </div>
      </section>

      {/* SETORES ATENDIDOS — áreas de atuação das empresas, sem citar clientes */}
      <section className="section section-reveal partners partners-showcase" id="setores" aria-labelledby="partners-title">
        <div className="container partner-header">
          <div>
            <p className="eyebrow">
              <span /> Setores atendidos
            </p>
            <h2 id="partners-title">Experiência em diferentes áreas de atuação.</h2>
          </div>
          <p>
            Da indústria ao varejo, adaptamos os programas de Saúde e Segurança do Trabalho à realidade de cada segmento
            e porte de empresa.
          </p>
        </div>
        <div className="container">
          <SetoresPainel setores={sectors} whatsapp={whatsappNumber} />
        </div>
      </section>

      <Diferenciais resumido />

      <CampoVan />

      {/* CAMPANHA DO MÊS — puxada do Calendário SST 2027 */}
      <section className="section section-reveal campanha-secao" aria-labelledby="campanha-titulo">
        <div className="container campanha-grade">
          <div>
            <p className="eyebrow">
              <span /> Calendário SST 2027
            </p>
            <h2 id="campanha-titulo">Um ano inteiro de saúde e segurança.</h2>
            <p>
              Campanhas de cada mês, ideias de ação para a sua empresa, datas de saúde e segurança e feriados, em um
              calendário interativo.
            </p>
            <Link className="button" to="/calendario-sst">
              <CalendarDays size={18} aria-hidden="true" /> Abrir o calendário
            </Link>
          </div>
          <Link className="campanha-card" to="/calendario-sst" search={{ mes: destaque.mes }}>
            <i
              className="campanha-card-faixa"
              aria-hidden="true"
              style={{
                background:
                  campanha.cores.length > 1
                    ? `linear-gradient(90deg, ${campanha.cores[0]} 50%, ${campanha.cores[1]} 50%)`
                    : campanha.cores[0],
              }}
            />
            <small>
              {destaque.rotulo} · {MESES[destaque.mes - 1]}
            </small>
            <strong>{campanha.nome}</strong>
            <span>{campanha.tema}</span>
            <span className="campanha-card-acao">
              <Lightbulb size={16} aria-hidden="true" /> {campanha.acao}
            </span>
            {proxima && (
              <span className="campanha-card-data">
                Próxima data: {String(proxima.dia).padStart(2, "0")}/{String(proxima.mes).padStart(2, "0")} ·{" "}
                {proxima.nome}
              </span>
            )}
            <span className="need-link">
              Ver o mês no calendário <ArrowRight size={16} aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>

      <section className="section section-reveal franquia-chamada"><div className="container"><p className="eyebrow"><span /> Expansão do grupo</p><h2>Quer ser franqueado do Grupo Altamed?</h2><p>Converse com a nossa equipe sobre a possibilidade de levar a marca à sua região.</p><Link className="button" to="/seja-um-franqueado">Conhecer a oportunidade <ArrowRight size={18} /></Link></div></section>

      {/* FECHAMENTO — formulário de proposta */}
      <ContatoSecao />
    </>
  );
}
