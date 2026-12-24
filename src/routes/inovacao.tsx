import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BellRing,
  CalendarCheck,
  Cpu,
  FileCheck2,
  KeyRound,
  Laptop,
  MapPin,
  Megaphone,
  MessageCircle,
  QrCode,
  RefreshCw,
  Send,
  Ticket,
  Truck,
} from "lucide-react";
import betoImg from "@/assets/beto-assistente.webp";
import { CtaFinal, PageHero } from "@/components/site/Blocos";
import { desenho, Foto } from "@/components/site/Foto";
import { Orkesstra } from "@/components/site/Plataforma";
import { CartoesIcone } from "@/components/site/ServicoExplica";
import { usePaginaPronta } from "@/components/site/SiteLayout";
import { linkWhatsapp } from "@/lib/site-conteudo";
import { cabecalhoDaPagina } from "@/lib/site-seo";

export const Route = createFileRoute("/inovacao")({
  staticData: { sitemap: true },
  head: () =>
    cabecalhoDaPagina(
      "Inovação e tecnologia em SST: Beto e OrkeSSTra | Grupo Altamed",
      "Conheça a tecnologia do Grupo Altamed: o Beto, que marca exames pelo WhatsApp, e o OrkeSSTra, plataforma própria com exames, certificados, faturas e eSocial.",
      "/inovacao",
    ),
  component: PaginaInovacao,
});

// Só entra aqui o que já funciona hoje no OrkeSSTra ou no atendimento.
const RECURSOS = [
  [
    Send,
    "Convite pelo WhatsApp",
    "O RH escolhe os colaboradores e o convite para o exame chega no celular.",
  ],
  [Megaphone, "Canal de denúncias por QR Code", "O funcionário envia o relato sem se identificar."],
  [Ticket, "Guia de parceiro com QR Code", "O parceiro confere na hora se a guia é válida."],
  [FileCheck2, "Eventos do eSocial", "Os dados de SST organizados para os envios da assessoria."],
  [
    KeyRound,
    "Código de segurança no acesso",
    "Além da senha, um código por e-mail confirma quem está entrando.",
  ],
  [Laptop, "Cursos online", "Treinamentos a distância na plataforma EAD."],
  [Truck, "Unidade móvel", "A estrutura de atendimento vai até a sua empresa."],
  [BellRing, "Aviso de vencimentos", "Exames em dia, a vencer e vencidos, visíveis para o RH."],
] as const;

const BETO = [
  [CalendarCheck, "Marca o exame"],
  [RefreshCw, "Remarca quando precisa"],
  [BellRing, "Lembra um dia antes"],
  [MapPin, "Envia o endereço e o preparo"],
] as const;

function PaginaInovacao() {
  usePaginaPronta();
  return (
    <>
      <PageHero
        etiqueta="Inovação e tecnologia"
        titulo="Tecnologia própria para a SST dar menos trabalho."
        texto="Um assistente que marca exames pelo WhatsApp e uma plataforma que mostra tudo ao seu RH."
        foto={desenho("inovacao", "Celular com conversa, notebook com painel e nuvem")}
      >
        <Link className="button" to="/contato">
          Ver na minha empresa <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </PageHero>
      <section className="tela tela-forte section-reveal" aria-labelledby="inovacao-beto">
        <div className="container rede-grade">
          <div>
            <h2 id="inovacao-beto">Beto, o assistente que atende no WhatsApp.</h2>
            <p className="tela-texto">
              A pessoa conversa como em qualquer mensagem. O Beto consulta os horários e resolve, e
              a nossa equipe assume quando for preciso.
            </p>
            <ul className="lista-dupla">
              {BETO.map(([Icone, texto]) => (
                <li key={texto}>
                  <Icone size={22} aria-hidden="true" /> {texto}
                </li>
              ))}
            </ul>
            <a
              className="button"
              href={linkWhatsapp(
                "Olá, vim pelo site do Grupo Altamed. Quero conhecer o agendamento pelo WhatsApp.",
              )}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" /> Conhecer o agendamento
            </a>
          </div>
          <img
            className="foto-marca"
            src={betoImg}
            alt="Beto, o assistente do Grupo Altamed"
            width={1366}
            height={768}
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>
      <Orkesstra />
      <section className="tela section-reveal" aria-labelledby="inovacao-assinatura">
        <div className="container rede-grade">
          <Foto
            foto={desenho("assinatura", "Certificado assinado sendo conferido pelo celular")}
            className="foto-marca"
          />
          <div>
            <h2 id="inovacao-assinatura">Certificado assinado, sem papel.</h2>
            <p className="tela-texto">
              O instrutor assina primeiro e o aluno assina pelo celular. O arquivo final guarda as
              assinaturas e o registro de quem assinou e quando.
            </p>
            <p className="rede-nota">
              <QrCode size={18} aria-hidden="true" /> O seu RH baixa tudo no Portal do Cliente.
            </p>
            <Link
              className="text-link"
              to="/servicos/$servico"
              params={{ servico: "treinamentos" }}
            >
              Ver os treinamentos <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <section className="tela tela-media section-reveal" aria-labelledby="inovacao-recursos">
        <div className="container">
          <h2 id="inovacao-recursos">O que mais já funciona.</h2>
          <CartoesIcone itens={RECURSOS} />
          <p className="base-tecnologia">
            <Cpu size={26} aria-hidden="true" />
            <span>
              <strong>Base de Operações de Tecnologia, em Blumenau.</strong> É de lá que cuidamos
              das operações de tecnologia do grupo.{" "}
              <Link to="/unidades/$cidade" params={{ cidade: "blumenau" }}>
                Conhecer a unidade
              </Link>
            </span>
          </p>
        </div>
      </section>
      <CtaFinal
        titulo="Quer ver a plataforma por dentro?"
        texto="Fale com a nossa equipe e conheça o OrkeSSTra e o Beto."
      />
    </>
  );
}
