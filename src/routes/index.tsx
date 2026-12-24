/**
 * Página inicial do Grupo Altamed (rota "/"), dividida em telas: cada tela tem
 * uma mensagem só e um layout próprio, sobre fundo claro. Ordem: abertura com os
 * clientes, o que muda, serviços, Beto, OrkeSSTra, estrutura, como funciona, parceiros,
 * dúvidas e proposta.
 * O índice lateral (IndiceTelas) leva de uma tela à outra.
 * As demais páginas ficam em arquivos próprios; cabeçalho e rodapé em
 * src/components/site/SiteLayout.tsx. Estilos em src/styles/telas.css e claro.css.
 */
import { useEffect, type CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Bell, CalendarCheck, MapPin, MessageCircle, MonitorCheck, UserPlus } from "lucide-react";
import { RESUMO } from "@/components/ServicosPainel";
import { ContatoSecao, Numeros } from "@/components/site/Blocos";
import { ClientesCarrossel } from "@/components/site/ClientesCarrossel";
import { Foto, FOTOS, type FotoSite } from "@/components/site/Foto";
import { IndiceTelas, type Tela } from "@/components/site/IndiceTelas";
import { Orkesstra, Parceiros } from "@/components/site/Plataforma";
import { ComoFunciona, Duvidas, OQueMuda } from "@/components/site/Vendas";
import { usePaginaPronta } from "@/components/site/SiteLayout";
import { LOGO_URL } from "@/components/site/Logo";
import { campanhaDoMes, hojeEmBrasilia, MESES, mesEmDestaque } from "@/lib/calendario-sst-2027";
import { linkWhatsapp, serviceTabs } from "@/lib/site-conteudo";
import { jsonLdParaScript, montarJsonLd, SITE_URL, units } from "@/lib/site-seo";
import betoImg from "../assets/beto-assistente.webp";

const TELAS: readonly Tela[] = [
  { id: "inicio", rotulo: "Início" },
  { id: "o-que-muda", rotulo: "O que muda" },
  { id: "solucoes", rotulo: "Serviços" },
  { id: "beto", rotulo: "Atendimento digital" },
  { id: "orkesstra", rotulo: "Plataforma" },
  { id: "estrutura", rotulo: "Estrutura" },
  { id: "como-funciona", rotulo: "Como funciona" },
  { id: "parceiros", rotulo: "Benefícios" },
  { id: "duvidas", rotulo: "Dúvidas" },
  { id: "proposta", rotulo: "Proposta" },
];

// Cidades com atendimento, sem repetir Blumenau (duas operações no mesmo local)
const FOTO_DO_SERVICO: Record<string, FotoSite> = {
  medicina: FOTOS.equipe,
  seguranca: FOTOS.capacete,
  treinamentos: FOTOS.campo,
  online: FOTOS.sala,
  assessoria: FOTOS.esocial,
};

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
          <div className="container abertura-grade">
            <div className="abertura-conteudo">
              <h1 id="abertura-titulo">Saúde e segurança do trabalho em dia, do exame ao eSocial.</h1>
              <p>
                Exames, programas, laudos e treinamentos com uma só equipe. Há mais de 22 anos ao lado de empresas em
                todo o Brasil.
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
            <div className="abertura-fotos">
              <Foto foto={FOTOS.dupla} prioridade className="abertura-foto-1" />
              <Foto foto={FOTOS.campo} prioridade sizes="(max-width: 900px) 45vw, 22vw" className="abertura-foto-2" />
              <Foto foto={FOTOS.equipe} prioridade className="abertura-foto-3" />
            </div>
          </div>
        </section>
        <ClientesCarrossel />
      </div>

      {/* 2. O QUE MUDA — o problema do RH e a resposta */}
      <OQueMuda id="o-que-muda" />

      {/* 3. SERVIÇOS — um em destaque e quatro ao lado, com o texto fora da foto */}
      <section id="solucoes" className="tela tela-suave section-reveal" aria-labelledby="solucoes-titulo">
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
                <Foto
                  foto={FOTO_DO_SERVICO[s.id] ?? FOTOS.equipe}
                  decorativa
                  sizes={i === 0 ? "(max-width: 900px) 92vw, 50vw" : "(max-width: 900px) 40vw, 25vw"}
                />
                <span className="solucao-texto">
                  <strong>{s.title}</strong>
                  <span>{RESUMO[s.id]?.linha}</span>
                  {i === 0 && <span className="solucao-extra">{s.intro}</span>}
                  <span className="solucao-ver">
                    Ver serviço <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BETO — o que o cliente ganha no dia a dia */}
      <section id="beto" className="tela section-reveal" aria-labelledby="beto-titulo">
        <div className="container beto-tela">
          <div className="beto-texto">
            <h2 id="beto-titulo">Exame marcado pelo WhatsApp, sem ligação e sem planilha.</h2>
            <p className="tela-texto">
              O Beto é o assistente de inteligência artificial do Grupo Altamed. Ele atende o seu RH a qualquer hora, e
              a nossa equipe assume a conversa quando for preciso.
            </p>
            <Link className="button" to="/contato">
              Quero o Beto na minha empresa <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <div className="beto-palco">
            <img
              className="beto-robo"
              src={betoImg}
              alt="Beto, o assistente do Grupo Altamed, segurando um celular"
              width={1366}
              height={768}
              loading="lazy"
              decoding="async"
            />
            <figure className="beto-conversa">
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
          <ul className="beto-lista">
            <li>
              <CalendarCheck size={24} aria-hidden="true" />
              <strong>Marca e remarca exames</strong> no melhor dia e horário.
            </li>
            <li>
              <Bell size={24} aria-hidden="true" />
              <strong>Lembra um dia antes,</strong> com o preparo de cada exame.
            </li>
            <li>
              <UserPlus size={24} aria-hidden="true" />
              <strong>Cadastra funcionários novos</strong> na própria conversa.
            </li>
            <li>
              <MonitorCheck size={24} aria-hidden="true" />
              <strong>Tudo no Portal do Cliente:</strong> certificados, faturas e vencimentos.
            </li>
          </ul>
        </div>
      </section>

      {/* 5. ORKESSTRA — o que a empresa resolve sozinha no portal */}
      <Orkesstra id="orkesstra" />

      {/* 6. ESTRUTURA — foto larga com o cartão das cidades por cima e os números */}
      <section id="estrutura" className="tela tela-estrutura section-reveal" aria-labelledby="estrutura-titulo">
        <div className="container estrutura-tela">
          <Foto foto={FOTOS.unidade} sizes="(max-width: 900px) 92vw, 80vw" />
          <div className="estrutura-cartao">
            <h2 id="estrutura-titulo">Na nossa unidade ou dentro da sua empresa.</h2>
            <p>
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

      {/* 7. COMO FUNCIONA */}
      <ComoFunciona id="como-funciona" />

      {/* 8. PARCEIROS — benefícios para os funcionários */}
      <Parceiros id="parceiros" />

      {/* 9. DÚVIDAS e outros caminhos (campanha do mês e franquia) */}
      <Duvidas id="duvidas" />
      <section className="caminhos section-reveal" aria-label="Franquia e calendário">
        <div className="container caminhos-grade">
          <Link to="/seja-um-franqueado" className="caminho">
            <Foto foto={FOTOS.van} decorativa sizes="(max-width: 700px) 92vw, 55vw" />
            <span>
              <strong>Seja um franqueado</strong>
              Leve a marca Grupo Altamed à sua região. Converse com a nossa equipe.
              <span className="solucao-ver">
                Conhecer a franquia <ArrowRight size={16} aria-hidden="true" />
              </span>
            </span>
          </Link>
          <Link to="/calendario-sst" search={{ mes: destaque.mes }} className="caminho">
            <Foto foto={FOTOS.sala} decorativa sizes="(max-width: 700px) 92vw, 35vw" />
            <span>
              <strong>
                {MESES[destaque.mes - 1]}: {campanha.nome}
              </strong>
              {campanha.acao}
              <span className="solucao-ver">
                Abrir o calendário SST <ArrowRight size={16} aria-hidden="true" />
              </span>
            </span>
          </Link>
        </div>
      </section>

      {/* 10. PROPOSTA — formulário */}
      <div id="proposta">
        <ContatoSecao />
      </div>
    </div>
  );
}
