/* Página para quem precisa do exame admissional logo: o que é, o que levar e o WhatsApp de cada unidade.
 * REVISÃO TÉCNICA: textos gerais sobre a NR-07; peça conferência ao time médico ao alterar. */
import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ClipboardList, FileCheck2, IdCard, MessageCircle } from "lucide-react";
import { ContatoSecao, PageHero } from "@/components/site/Blocos";
import { desenho } from "@/components/site/Foto";
import { usePaginaPronta } from "@/components/site/SiteLayout";
import { CartoesCidades } from "@/components/site/Unidades";
import { Duvidas } from "@/components/site/Vendas";
import { linkWhatsapp } from "@/lib/site-conteudo";
import { cabecalhoDaPagina } from "@/lib/site-seo";

export const Route = createFileRoute("/exame-admissional")({
  staticData: { sitemap: true },
  head: () =>
    cabecalhoDaPagina(
      "Exame admissional em Campinas, São Paulo, Valinhos e Blumenau | Grupo Altamed",
      "Marque o exame admissional pelo WhatsApp da unidade mais próxima. Veja o que levar, quando fazer e tire as dúvidas da contratação.",
      "/exame-admissional",
    ),
  component: PaginaAdmissional,
});

const ASSUNTO = "Preciso marcar um exame admissional.";

const PASSOS = [
  {
    icone: MessageCircle,
    titulo: "Chame a unidade",
    texto: "Informe a empresa, o cargo e a cidade. Mostramos os horários disponíveis.",
  },
  {
    icone: IdCard,
    titulo: "Leve o documento",
    texto: "Documento oficial com foto, CPF e o encaminhamento da empresa, se houver.",
  },
  {
    icone: ClipboardList,
    titulo: "Faça os exames",
    texto: "Avaliação clínica e os exames que o PCMSO da empresa pede para o cargo.",
  },
  {
    icone: FileCheck2,
    titulo: "Receba o ASO",
    texto: "O Atestado de Saúde Ocupacional informa se a pessoa está apta para a função.",
  },
] as const;

const DUVIDAS: readonly [string, string][] = [
  [
    "Quando o exame admissional precisa ser feito?",
    "Antes de a pessoa começar a trabalhar. Combine a data do exame junto com a data de início.",
  ],
  ["Quem paga o exame?", "A empresa. O colaborador não paga pelos exames ocupacionais."],
  [
    "Precisa de jejum?",
    "Depende dos exames pedidos para o cargo. Ao marcar, a equipe informa se há algum preparo.",
  ],
  [
    "Minha empresa ainda não tem PCMSO. E agora?",
    "Fale com a nossa equipe: também elaboramos o PCMSO e o PGR e indicamos por onde começar.",
  ],
  [
    "Posso marcar para várias pessoas?",
    "Pode. Envie a lista pelo WhatsApp. Para grupos maiores, avaliamos levar os exames até a empresa.",
  ],
];

function PaginaAdmissional() {
  usePaginaPronta();
  return (
    <>
      <PageHero
        etiqueta="Exame admissional"
        titulo="Vai contratar? Marque o exame admissional pelo WhatsApp."
        texto="Escolha a unidade mais próxima, diga o cargo e combine o horário. O colaborador só precisa levar um documento com foto."
        foto={desenho("admissional", "Pessoa chegando para o exame admissional")}
      >
        <a className="button" href="#escolher-unidade">
          Escolher a unidade <ArrowRight size={18} aria-hidden="true" />
        </a>
        <a
          className="abertura-whats"
          href={linkWhatsapp(`Olá, vim pelo site do Grupo Altamed. ${ASSUNTO}`)}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={18} aria-hidden="true" /> Ainda não sei qual
        </a>
      </PageHero>
      <section
        id="escolher-unidade"
        className="tela tela-suave section-reveal"
        aria-labelledby="admissional-unidades"
      >
        <div className="container">
          <h2 id="admissional-unidades">Onde fica melhor para o colaborador?</h2>
          <CartoesCidades assunto={ASSUNTO} />
        </div>
      </section>
      <section className="tela section-reveal" aria-labelledby="admissional-passos">
        <div className="container">
          <h2 id="admissional-passos">Da mensagem ao ASO.</h2>
          <ol className="passos-linha">
            {PASSOS.map(({ icone: Icone, titulo, texto }, n) => (
              <li key={titulo} className="reveal-item" style={{ "--i": n } as CSSProperties}>
                <Icone size={26} aria-hidden="true" />
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Duvidas
        titulo="O que perguntam sobre o admissional."
        itens={DUVIDAS}
        fundo="tela-media"
      />
      <ContatoSecao
        servico="medicina"
        mensagemInicial="Quero contratar exames admissionais para a minha empresa."
      />
    </>
  );
}
