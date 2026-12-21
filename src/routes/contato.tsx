import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink, LogIn } from "lucide-react";
import { ContatoSecao, PageHero } from "@/components/site/Blocos";
import { usePaginaPronta } from "@/components/site/SiteLayout";
import { campanhas } from "@/lib/calendario-sst-2027";
import { servicoPorId } from "@/lib/site-conteudo";
import { ACESSOS_CLIENTE, cabecalhoDaPagina } from "@/lib/site-seo";

export const Route = createFileRoute("/contato")({
  staticData: { sitemap: true },
  // "servico" e "campanha" vêm dos botões das outras páginas e já preenchem a mensagem.
  // Só valores conhecidos são aceitos (nada de texto livre vindo do link).
  validateSearch: (search: Record<string, unknown>): { servico?: string; campanha?: string } => {
    const servico = search["servico"];
    const campanha = campanhas.find((c) => c.nome === search["campanha"])?.nome;
    return {
      ...(typeof servico === "string" && servicoPorId(servico) ? { servico } : {}),
      ...(campanha ? { campanha } : {}),
    };
  },
  head: () =>
    cabecalhoDaPagina(
      "Contato e pedido de proposta | Grupo Altamed",
      "Peça uma proposta de Saúde e Segurança do Trabalho para a sua empresa ou fale com uma das unidades do Grupo Altamed pelo WhatsApp.",
      "/contato",
    ),
  component: PaginaContato,
});

function PaginaContato() {
  usePaginaPronta();
  const { servico, campanha } = Route.useSearch();
  const s = servico ? servicoPorId(servico) : undefined;
  const mensagem = campanha
    ? `Quero fazer a ação da campanha ${campanha} na minha empresa.`
    : s
      ? `Tenho interesse em ${s.title}.`
      : "";
  return (
    <>
      <PageHero
        etiqueta="Contato"
        titulo={s ? `Proposta de ${s.title}` : campanha ? `Ação de ${campanha}` : "Peça a sua proposta."}
        texto="Preencha o formulário e nossa equipe responde pelo canal que você escolher. Se preferir, chame uma das unidades no WhatsApp."
      />
      <div className="container contato-franquia"><p>Quer ser franqueado? <Link className="text-link" to="/seja-um-franqueado">Fale com a equipe sobre franquias</Link></p></div>
      <ContatoSecao mensagemInicial={mensagem} />
      <section className="section acessos-secao section-reveal" aria-labelledby="acessos-titulo">
        <div className="container">
          <div className="section-heading centered">
            <p className="eyebrow">
              <span /> Área do cliente
            </p>
            <h2 id="acessos-titulo">Já é cliente? Acesse os sistemas.</h2>
          </div>
          <div className="acessos-grade">
            {ACESSOS_CLIENTE.map((a) => (
              <a key={a.nome} href={a.url} target="_blank" rel="noopener noreferrer" className="acesso-card">
                <span className="acesso-icone">
                  <LogIn size={22} aria-hidden="true" />
                </span>
                <span>
                  <strong>{a.nome}</strong>
                  <small>{a.descricao}</small>
                </span>
                <ExternalLink size={18} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
