/* =============================================================
 * Seções institucionais reaproveitadas pelas páginas:
 * Quem somos, Propósito, Diferenciais (com o Beto) e a van em campo.
 * ============================================================= */
import type { CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Bell,
  Bot,
  CalendarCheck,
  Check,
  HeartPulse,
  Leaf,
  Network,
  Scale,
  Target,
  TrendingUp,
  UserPlus,
} from "lucide-react";
import betoImg from "../../assets/beto-assistente.webp";
import protectionPhoto from "../../assets/protecao-trabalho.webp.asset.json";
import mobileUnitAsset from "../../assets/altamed-unidade-movel-nova.png.asset.json";
import { differentiators } from "@/lib/site-conteudo";
import { srcSetCdn, units } from "@/lib/site-seo";
import { Numeros } from "./Blocos";

export function QuemSomos() {
  return (
    <section className="section section-reveal about" id="quem-somos">
        <div className="container about-grid">
          <div className="about-visual">
            <img
              src={protectionPhoto.url}
              srcSet={srcSetCdn(protectionPhoto.url, [400, 739])}
              sizes="(max-width: 900px) 100vw, 45vw"
              alt="Profissional com capacete e colete de segurança no trabalho"
              width={739}
              height={415}
              loading="lazy"
              decoding="async"
            />
            <div className="coverage-badge">
              <Network size={24} />
              <span>
                Atendemos mais de
                <br />
                <strong>1.000 empresas</strong>
              </span>
            </div>
          </div>
          <div className="about-copy">
            <p className="eyebrow">
              <span /> Quem somos
            </p>
            <h2>Uma estrutura de SST que acompanha sua operação.</h2>
            <p>
              O Grupo Altamed é uma das referências nacionais em Saúde Ocupacional, Segurança do Trabalho e Gestão de
              SST. Há mais de 22 anos, unimos excelência técnica, inovação e cuidado genuíno com as pessoas.
            </p>
            <p>
              Nosso sistema de gestão é <strong>100% online e integrado ao eSocial</strong>, oferecendo mais agilidade,
              padronização e segurança para empresas de todos os portes.
            </p>
            <div className="unit-list">
              {units.map((unit) => (
                <span key={unit.id}>
                  <Check size={16} /> {unit.city}
                  {unit.city === "Blumenau" ? ` · ${unit.papel}` : ""}
                </span>
              ))}
            </div>
            <p className="network-note">Unidades próprias e uma ampla rede de credenciados em todo o Brasil. Em Blumenau, atendimento e tecnologia são duas operações distintas no mesmo local.</p>
          </div>
        </div>
        <Numeros />
      </section>
  );
}

export function Proposito() {
  return (
      <section className="section section-reveal purpose-section">
        <div className="container">
          <div className="section-heading centered">
            <p className="eyebrow">
              <span /> Nosso propósito
            </p>
            <h2>Segurança para hoje. Confiança para o futuro.</h2>
          </div>
          <div className="purpose-grid">
            <article className="purpose-card featured reveal-item" style={{ "--i": 0 } as CSSProperties}>
              <div className="icon-box">
                <Target />
              </div>
              <span>01</span>
              <h3>Missão</h3>
              <p>
                Promover ambientes de trabalho mais seguros, saudáveis e produtivos por meio de soluções integradas em
                SST.
              </p>
            </article>
            <article className="purpose-card reveal-item" style={{ "--i": 1 } as CSSProperties}>
              <div className="icon-box">
                <TrendingUp />
              </div>
              <span>02</span>
              <h3>Visão</h3>
              <p>
                Ser referência nacional em Saúde Ocupacional e Segurança do Trabalho, reconhecida por inovação e
                qualidade.
              </p>
            </article>
            <article className="purpose-card values-card reveal-item" style={{ "--i": 2 } as CSSProperties}>
              <div className="icon-box">
                <Leaf />
              </div>
              <span>03</span>
              <h3>Valores</h3>
              <div className="value-list">
                <p>
                  <HeartPulse /> Compromisso com a Vida
                </p>
                <p>
                  <Scale /> Ética e Transparência
                </p>
                <p>
                  <BadgeCheck /> Excelência Técnica
                </p>
                <p>
                  <TrendingUp /> Melhoria Contínua
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
  );
}

export function Diferenciais({ resumido = false }: { resumido?: boolean }) {
  const lista = resumido ? differentiators.slice(0, 4) : differentiators;
  return (
      <section className="section section-reveal differentiators" id="diferenciais">
        <div className="container">
          <div className="difference-heading">
            <div>
              <p className="eyebrow">
                <span /> Por que Altamed
              </p>
              <h2>
                SST que se torna um <em>diferencial competitivo.</em>
              </h2>
            </div>
          </div>
          <p className="difference-intro">
            Da avaliação de riscos à gestão de exames e documentos, conectamos pessoas, processos e obrigações em SST.
          </p>
          {!resumido && (
          <article className="beto-card">
            <div className="beto-card-img">
              <img
                src={betoImg}
                alt="Beto, o assistente de IA do Grupo Altamed, segurando um celular e fazendo sinal de positivo"
                width={1366}
                height={768}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="beto-card-texto">
              <span className="beto-etiqueta">
                <Bot size={16} aria-hidden="true" /> Assistente de IA no WhatsApp
              </span>
              <h3>Conheça o Beto, o assistente que cuida do seu dia a dia de SST</h3>
              <p>
                Em vez de ligar ou trocar e-mails, o colaborador resolve tudo numa conversa simples de WhatsApp, a qualquer hora.
              </p>
              <ul>
                <li>
                  <CalendarCheck size={20} aria-hidden="true" />
                  <span><strong>Marca exames</strong> escolhendo o melhor dia e horário.</span>
                </li>
                <li>
                  <Bell size={20} aria-hidden="true" />
                  <span><strong>Relembra o exame</strong> um dia antes, com o preparo necessário.</span>
                </li>
                <li>
                  <UserPlus size={20} aria-hidden="true" />
                  <span><strong>Cadastra funcionários</strong> novos para a sua empresa.</span>
                </li>
              </ul>
              <Link className="button" to="/contato">
                Quero o Beto na minha empresa <ArrowRight size={18} />
              </Link>
            </div>
          </article>
          )}
          <div className="difference-grid">
            {lista.map(([Icon, title, description], index) => (
              <article
                key={title}
                className="difference-card reveal-item"
                style={{ "--i": index } as CSSProperties}
              >
                <span className="difference-card-icon">
                  <Icon size={26} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          {resumido && (
            <p className="difference-mais">
              <Link className="text-link" to="/sobre">
                Conheça o Grupo Altamed e o assistente Beto <ArrowRight size={17} />
              </Link>
            </p>
          )}
        </div>
      </section>
  );
}

export function CampoVan() {
  return (
      <section className="field-section section-reveal" aria-label="Altamed em ação">
        <div className="container field-grid">
          <div className="field-copy">
            <p className="eyebrow">
              <span /> Cuidado onde você precisa
            </p>
            <h2>Mais perto da sua operação.</h2>
            <p>
              Do atendimento in company à gestão digital, conectamos pessoas, prevenção e tecnologia em cada etapa da
              jornada.
            </p>
            <Link to="/servicos" className="field-link">
              Conheça nossos serviços <ArrowRight size={18} />
            </Link>
          </div>
          <div className="field-image">
            <img
              src={mobileUnitAsset.url}
              srcSet={srcSetCdn(mobileUnitAsset.url, [600, 900, 1200])}
              sizes="(max-width: 900px) 100vw, 50vw"
              alt="Van do Grupo Altamed estacionada em frente a uma unidade da empresa"
              width={1376}
              height={768}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>
  );
}
