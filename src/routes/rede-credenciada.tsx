import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  ClipboardList,
  FileCheck2,
  MapPinned,
  Truck,
  UserPlus,
} from "lucide-react";
import { CtaFinal, PageHero } from "@/components/site/Blocos";
import { desenho, Foto } from "@/components/site/Foto";
import { MapaCobertura } from "@/components/site/MapaCobertura";
import { ConsultaCidade } from "@/components/site/Rede";
import { CartoesIcone } from "@/components/site/ServicoExplica";
import { usePaginaPronta } from "@/components/site/SiteLayout";
import { Duvidas } from "@/components/site/Vendas";
import { cabecalhoDaPagina } from "@/lib/site-seo";

export const Route = createFileRoute("/rede-credenciada")({
  staticData: { sitemap: true },
  head: () =>
    cabecalhoDaPagina(
      "Rede credenciada em todo o Brasil para exames ocupacionais | Grupo Altamed",
      "Clínicas credenciadas nos 27 estados para exames ocupacionais de equipes e filiais em outras cidades, com a gestão feita pelo Grupo Altamed.",
      "/rede-credenciada",
    ),
  component: PaginaRede,
});

const PASSOS = [
  [
    ClipboardList,
    "Você diz onde a equipe está",
    "Informe as cidades, as funções e quantas pessoas são.",
  ],
  [MapPinned, "Indicamos a clínica", "Confirmamos o local, os exames disponíveis e o preparo."],
  [CalendarCheck, "O colaborador é atendido", "Ele vai à clínica com um documento com foto."],
  [FileCheck2, "A gestão continua aqui", "A mesma equipe acompanha os exames de todas as cidades."],
] as const;

const QUANDO = [
  [Building2, "Filiais em outras cidades", "Um só contato para os exames de toda a empresa."],
  [UserPlus, "Contratação à distância", "O admissional perto da casa de quem vai começar."],
  [Truck, "Equipes em viagem ou obra", "Atendimento onde a operação está acontecendo."],
] as const;

const DUVIDAS: readonly [string, string][] = [
  [
    "A minha cidade tem clínica credenciada?",
    "A rede está em todos os estados. Informe a sua cidade e confirmamos a clínica mais próxima e os exames que ela faz.",
  ],
  [
    "Preciso falar com cada clínica?",
    "Não. A conversa é com o Grupo Altamed, que indica o local e acompanha os exames.",
  ],
  [
    "A clínica faz todos os exames?",
    "Depende da cidade. Quando faltar algum exame no mesmo local, avisamos antes e indicamos a alternativa.",
  ],
  [
    "Tenho uma clínica. Posso ser credenciado?",
    "Fale com a nossa equipe pelo WhatsApp ou pela página de contato e conte a cidade e os exames que você realiza.",
  ],
];

function PaginaRede() {
  usePaginaPronta();
  return (
    <>
      <PageHero
        etiqueta="Rede credenciada"
        titulo="A sua equipe está em outra cidade? Nós também."
        texto="Clínicas credenciadas nos 27 estados, para a sua empresa cuidar de todo mundo com um só contato."
        foto={desenho("rede", "Mapa com clínicas ligadas por um caminho")}
      >
        <a className="button" href="#consultar">
          Consultar uma cidade <ArrowRight size={18} aria-hidden="true" />
        </a>
      </PageHero>
      <section className="tela tela-suave section-reveal" aria-labelledby="rede-como">
        <div className="container">
          <h2 id="rede-como">Como funciona.</h2>
          <CartoesIcone itens={PASSOS} />
        </div>
      </section>
      <section
        className="tela tela-forte section-reveal"
        id="consultar"
        aria-labelledby="rede-consulta"
      >
        <div className="container rede-grade">
          <div>
            <h2 id="rede-consulta">Consulte a sua cidade.</h2>
            <p className="tela-texto">
              Escreva o nome da cidade. A pergunta já sai pronta no WhatsApp.
            </p>
            <ConsultaCidade />
          </div>
          <Foto
            foto={desenho("credenciada", "Trabalhador chegando a uma clínica credenciada")}
            className="foto-marca"
          />
        </div>
      </section>
      <MapaCobertura />
      <section className="tela tela-media section-reveal" aria-labelledby="rede-quando">
        <div className="container">
          <h2 id="rede-quando">Quando ela ajuda.</h2>
          <CartoesIcone itens={QUANDO} />
          <p className="cidade-nota">
            Está perto de Campinas, São Paulo, Valinhos ou Blumenau?{" "}
            <Link to="/unidades">Veja as nossas unidades próprias.</Link>
          </p>
        </div>
      </section>
      <Duvidas titulo="Dúvidas sobre a rede." itens={DUVIDAS} />
      <CtaFinal
        titulo="Uma só gestão, em todas as cidades."
        texto="Conte onde estão as suas equipes e receba uma proposta."
      />
    </>
  );
}
