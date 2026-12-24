import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import { ContatoForm } from "@/components/forms/ContatoForm";
import { usePaginaPronta, useSite } from "@/components/site/SiteLayout";
import { cabecalhoDaPagina } from "@/lib/site-seo";
import { RESUMO } from "@/components/ServicosPainel";
import { Numeros } from "@/components/site/Blocos";
import { desenho, Foto, FOTOS } from "@/components/site/Foto";
import { Duvidas } from "@/components/site/Vendas";
import { linkWhatsapp, serviceTabs } from "@/lib/site-conteudo";
import betoImg from "@/assets/beto-assistente.webp";

const DUVIDAS: readonly [string, string][] = [
  ["Preciso já ter uma empresa ou uma equipe?", "Não. Basta contar seu interesse e a cidade que você tem em mente."],
  ["Quais são os valores e as condições?", "A equipe apresenta as condições comerciais na conversa, antes de qualquer decisão sua."],
  ["O contato me compromete com algo?", "Não. O contato não representa aprovação nem compromisso de contratação, para nenhum dos lados."],
  ["Posso escolher a minha região?", "Informe a cidade de interesse no formulário e a equipe conversa com você sobre a possibilidade."],
];

export const Route = createFileRoute("/seja-um-franqueado")({
  staticData: { sitemap: true },
  head: () => cabecalhoDaPagina("Seja um franqueado | Grupo Altamed", "Converse com o Grupo Altamed sobre o interesse em ser franqueado e levar a marca à sua região.", "/seja-um-franqueado"),
  component: PaginaFranquias,
});

function PaginaFranquias() {
  usePaginaPronta();
  const { abrirPolitica } = useSite();
  return <>
    <section className="franquia-abertura">
      <div className="container franquia-grade">
        <div>
          <p className="eyebrow"><span /> Expansão · Grupo Altamed</p>
          <h1>Seja um franqueado<br /><em>do Grupo Altamed.</em></h1>
          <p>Vamos conversar sobre a possibilidade de levar a nossa marca à sua região. Conte seu interesse e conheça as condições com a nossa equipe.</p>
          <Link to="/seja-um-franqueado" hash="interesse-franquia" className="button">Tenho interesse em ser franqueado <ArrowRight size={18} /></Link>
        </div>
        <Foto foto={FOTOS.van} prioridade className="foto-marca" />
      </div>
    </section>
    <section className="section section-reveal franquia-numeros" aria-label="O Grupo Altamed em números"><Numeros /></section>
    <section className="tela section-reveal" aria-labelledby="franquia-marca">
      <div className="container franquia-marca-grade">
        <Foto foto={desenho("franquia", "Duas pessoas em frente a uma unidade")} className="foto-marca" />
        <div>
          <h2 id="franquia-marca">Uma marca com cinco frentes de serviço.</h2>
          <p className="tela-texto">Toda empresa com empregados precisa cuidar de saúde e segurança do trabalho. O Grupo Altamed atende essa rotina de ponta a ponta.</p>
          <ul className="franquia-servicos">
            {serviceTabs.map((s) => { const Icone = s.icon; return <li key={s.id}><Icone size={24} aria-hidden={true} /><span><strong>{s.title}</strong>{RESUMO[s.id]?.linha}</span></li>; })}
          </ul>
          <Link to="/sobre" className="text-link">Conhecer o Grupo Altamed <ArrowRight size={18} /></Link>
        </div>
      </div>
    </section>
    <section className="tela tela-suave section-reveal" aria-labelledby="franquia-tecnologia">
      <div className="container franquia-tecnologia">
        <div>
          <h2 id="franquia-tecnologia">Tecnologia própria no atendimento.</h2>
          <p className="tela-texto">O Beto, nosso assistente de inteligência artificial, marca exames pelo WhatsApp. O Portal do Cliente reúne certificados, faturas e vencimentos, com gestão online integrada ao eSocial.</p>
        </div>
        <img src={betoImg} alt="Beto, o assistente do Grupo Altamed" width={1366} height={768} loading="lazy" decoding="async" />
      </div>
    </section>
    <section className="section section-reveal">
      <div className="container">
        <div className="section-heading"><h2>Como começa a conversa.</h2></div>
        <ol className="passos franquia-passos">
          <li><span className="passo-n">1</span><h3>Conte seu interesse</h3><p>Informe seus contatos e a cidade onde deseja atuar.</p></li>
          <li><span className="passo-n">2</span><h3>Converse com a equipe</h3><p>Apresente seu perfil e tire suas dúvidas sobre a oportunidade.</p></li>
          <li><span className="passo-n">3</span><h3>Avalie as condições</h3><p>Conheça os detalhes comerciais com a equipe antes de decidir.</p></li>
        </ol>
      </div>
    </section>
    <Duvidas titulo="Dúvidas sobre a franquia." itens={DUVIDAS} foto={FOTOS.unidade} />
    <section id="interesse-franquia" className="contact-section section-reveal">
      <div className="container contact-grid">
        <div className="contact-copy"><p className="eyebrow"><span /> Seja um franqueado</p><h2>Qual região você tem em mente?</h2><p>Preencha seus contatos e a cidade de interesse. Não é necessário já ter uma empresa ou uma equipe formada.</p><p>As condições da franquia serão apresentadas pela equipe. Este contato não representa aprovação ou compromisso de contratação.</p><a className="button" href={linkWhatsapp("Olá, tenho interesse em ser franqueado do Grupo Altamed. Gostaria de conversar sobre a oportunidade.")} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Falar sobre franquias no WhatsApp</a></div>
        <ContatoForm modo="franquia" aoAbrirPolitica={abrirPolitica} />
      </div>
    </section>
  </>;
}
