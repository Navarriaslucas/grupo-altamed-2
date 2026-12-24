import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CtaFinal, PageHero } from "@/components/site/Blocos";
import { CampoBusca, CartaoTermo, NavConteudo } from "@/components/site/Conteudo";
import { desenho } from "@/components/site/Foto";
import { usePaginaPronta } from "@/components/site/SiteLayout";
import {
  buscarTermos,
  idDoTermo,
  semAcento,
  TEMAS_DICIONARIO,
  TERMOS,
  type Termo,
} from "@/lib/dicionario";
import { cabecalhoDaPagina, jsonLdParaScript, SITE_URL } from "@/lib/site-seo";

export const Route = createFileRoute("/dicionario-sst")({
  staticData: { sitemap: true },
  head: () => ({
    ...cabecalhoDaPagina(
      "Dicionário de SST: ASO, PGR, PCMSO, CAT e outras siglas | Grupo Altamed",
      "O significado das siglas e dos termos de Saúde e Segurança do Trabalho, em linguagem simples: ASO, PGR, PCMSO, CAT, EPI, NR e muito mais.",
      "/dicionario-sst",
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: jsonLdParaScript({
          "@context": "https://schema.org",
          "@type": "DefinedTermSet",
          name: "Dicionário de SST do Grupo Altamed",
          url: `${SITE_URL}/dicionario-sst`,
          hasDefinedTerm: TERMOS.map((t) => ({
            "@type": "DefinedTerm",
            name: t.termo,
            description: t.texto,
            url: `${SITE_URL}/dicionario-sst#${idDoTermo(t)}`,
          })),
        }),
      },
    ],
  }),
  component: PaginaDicionario,
});

const letraDe = (t: Termo) => semAcento(t.termo).charAt(0).toUpperCase();

function PaginaDicionario() {
  usePaginaPronta();
  const [busca, setBusca] = useState("");
  const [tema, setTema] = useState("");
  const termos = useMemo(() => buscarTermos(busca, tema), [busca, tema]);
  const letras = useMemo(() => {
    const grupos = new Map<string, Termo[]>();
    for (const t of termos) grupos.set(letraDe(t), [...(grupos.get(letraDe(t)) ?? []), t]);
    return [...grupos].sort(([a], [b]) => a.localeCompare(b));
  }, [termos]);
  const buscando = busca.trim() !== "";
  return (
    <>
      <PageHero
        etiqueta="Dicionário de SST"
        titulo="As siglas da SST, traduzidas."
        texto="Digite a palavra que apareceu no documento, no e-mail ou na fiscalização e entenda na hora."
        foto={desenho("dicionario", "Livro aberto com uma lupa sobre a sigla SST")}
      />
      <NavConteudo />
      <section className="tela tela-suave" aria-label="Termos do dicionário">
        <div className="container">
          <CampoBusca
            valor={busca}
            aoMudar={setBusca}
            rotulo="Buscar no dicionário"
            exemplo="Ex.: ASO, insalubridade, CIPA"
          />
          <div className="filtros" role="group" aria-label="Filtrar por tema">
            {["", ...TEMAS_DICIONARIO].map((t) => (
              <button key={t} type="button" aria-pressed={tema === t} onClick={() => setTema(t)}>
                {t || "Todos"}
              </button>
            ))}
          </div>
          {!buscando && (
            <nav className="letras" aria-label="Ir para a letra">
              {letras.map(([l]) => (
                <a key={l} href={`#letra-${l}`}>
                  {l}
                </a>
              ))}
            </nav>
          )}
          <p className="busca-aviso" aria-live="polite">
            {termos.length === 0
              ? "Não encontramos esse termo. Tente outra palavra ou outro tema."
              : `${termos.length} ${termos.length === 1 ? "termo" : "termos"}`}
          </p>
          {buscando ? (
            <dl className="termos-grade">
              {termos.map((t) => (
                <CartaoTermo key={t.termo} termo={t} />
              ))}
            </dl>
          ) : (
            letras.map(([l, itens]) => (
              <div key={l} className="letra" id={`letra-${l}`}>
                <h2>{l}</h2>
                <dl className="termos-grade">
                  {itens.map((t) => (
                    <CartaoTermo key={t.termo} termo={t} ancora />
                  ))}
                </dl>
              </div>
            ))
          )}
          <p className="cidade-nota">
            Conteúdo informativo. As regras completas estão nas normas oficiais.
          </p>
        </div>
      </section>
      <CtaFinal
        titulo="Entendeu o termo. E a sua empresa, está em dia?"
        texto="Conte a sua situação e mostramos o que falta."
      />
    </>
  );
}
