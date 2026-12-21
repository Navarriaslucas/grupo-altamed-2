import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import { ContatoForm } from "@/components/forms/ContatoForm";
import { usePaginaPronta, useSite } from "@/components/site/SiteLayout";
import { cabecalhoDaPagina, srcSetCdn } from "@/lib/site-seo";
import { linkWhatsapp } from "@/lib/site-conteudo";
import parceria from "@/assets/parceria-franquias.png.asset.json";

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
        <figure><img src={parceria.url} srcSet={srcSetCdn(parceria.url, [600, 1000, 1536])} sizes="(max-width: 900px) 90vw, 48vw" width={1536} height={1024} fetchPriority="high" alt="Cena ilustrativa de uma conversa profissional sobre parceria" /><figcaption>Imagem ilustrativa</figcaption></figure>
      </div>
    </section>
    <section className="section section-reveal">
      <div className="container">
        <div className="section-heading"><p className="eyebrow"><span /> Nossa atuação</p><h2>Saúde, segurança e gestão conectadas.</h2><p>O Grupo Altamed atua em Saúde Ocupacional, Segurança do Trabalho, treinamentos e gestão de SST. Conheça o grupo e converse sobre a oportunidade de franquia.</p></div>
        <Link to="/sobre" className="text-link">Conhecer o Grupo Altamed <ArrowRight size={18} /></Link>
        <ol className="passos franquia-passos">
          <li><span className="passo-n">1</span><h3>Conte seu interesse</h3><p>Informe seus contatos e a cidade onde deseja atuar.</p></li>
          <li><span className="passo-n">2</span><h3>Converse com a equipe</h3><p>Apresente seu perfil e tire suas dúvidas sobre a oportunidade.</p></li>
          <li><span className="passo-n">3</span><h3>Avalie as condições</h3><p>Conheça os detalhes comerciais com a equipe antes de decidir.</p></li>
        </ol>
      </div>
    </section>
    <section id="interesse-franquia" className="contact-section section-reveal">
      <div className="container contact-grid">
        <div className="contact-copy"><p className="eyebrow"><span /> Seja um franqueado</p><h2>Qual região você tem em mente?</h2><p>Preencha seus contatos e a cidade de interesse. Não é necessário já ter uma empresa ou uma equipe formada.</p><p>As condições da franquia serão apresentadas pela equipe. Este contato não representa aprovação ou compromisso de contratação.</p><a className="button" href={linkWhatsapp("Olá, tenho interesse em ser franqueado do Grupo Altamed. Gostaria de conversar sobre a oportunidade.")} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Falar sobre franquias no WhatsApp</a></div>
        <ContatoForm modo="franquia" aoAbrirPolitica={abrirPolitica} />
      </div>
    </section>
  </>;
}
