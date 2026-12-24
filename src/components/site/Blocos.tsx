/* =============================================================
 * Blocos reutilizados pelas páginas: abertura de página interna,
 * números em destaque, chamada final e seção de contato com formulário.
 * ============================================================= */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { ContatoForm } from "@/components/forms/ContatoForm";
import { linkWhatsapp } from "@/lib/site-conteudo";
import { cidadePorId, type CidadeId } from "@/lib/cidades";
import { formatarNumero, units, valorDoContador } from "@/lib/site-seo";
import { Foto, FOTOS, type FotoSite } from "./Foto";
import { useSite } from "./SiteLayout";

/** Abertura das páginas internas: etiqueta, título (h1), texto, botões e, se houver, uma foto ao lado. */
export function PageHero({
  etiqueta,
  titulo,
  texto,
  children,
  style,
  foto,
}: {
  etiqueta: ReactNode;
  titulo: ReactNode;
  texto?: ReactNode;
  children?: ReactNode;
  style?: CSSProperties;
  foto?: FotoSite;
}) {
  return (
    <section className={`page-hero${foto ? " com-foto" : ""}`} {...(style ? { style } : {})}>
      <div className="container page-hero-inner">
        <div>
          <p className="eyebrow">
            <span /> {etiqueta}
          </p>
          <h1>{titulo}</h1>
          {texto && <p className="page-hero-texto">{texto}</p>}
          {children && <div className="page-hero-acoes">{children}</div>}
        </div>
        {foto && <Foto foto={foto} prioridade className="foto-marca" />}
      </div>
    </section>
  );
}

/**
 * Número que conta de 0 até o valor final quando entra na tela.
 * Começa no valor REAL: o HTML do servidor (buscadores, leitores de tela, sem
 * JavaScript) já traz o número certo. A animação só roda depois da hidratação
 * e é dispensada com "reduzir movimento".
 */
function useAnimatedNumber(target: number, duration = 1800) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = useState(target);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (started || !entries.some((entry) => entry.isIntersecting)) return;
        started = true;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          setValue(valorDoContador(target, progress));
          if (progress < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, duration]);
  return { ref, value };
}

/** Os três números do Grupo Altamed (anos, empresas, colaboradores). */
export function Numeros() {
  const anos = useAnimatedNumber(22);
  const empresas = useAnimatedNumber(1000);
  const colaboradores = useAnimatedNumber(45);
  return (
    <div className="container stats" aria-label="Números do Grupo Altamed">
      <div className="reveal-item" style={{ "--i": 0 } as CSSProperties} role="img" aria-label="Mais de 22 anos de mercado">
        <strong>
          +<span ref={anos.ref}>{formatarNumero(anos.value)}</span>
        </strong>
        <span>anos de mercado</span>
      </div>
      <div className="reveal-item" style={{ "--i": 1 } as CSSProperties} role="img" aria-label="Mais de 1.000 empresas atendidas">
        <strong>
          +<span ref={empresas.ref}>{formatarNumero(empresas.value)}</span>
        </strong>
        <span>empresas atendidas</span>
      </div>
      <div
        className="reveal-item"
        style={{ "--i": 2 } as CSSProperties}
        role="img"
        aria-label="Mais de 45 mil colaboradores monitorados"
      >
        <strong>
          +<span ref={colaboradores.ref}>{formatarNumero(colaboradores.value)}</span> mil
        </strong>
        <span>colaboradores monitorados</span>
      </div>
    </div>
  );
}

/** Faixa de fechamento das páginas: leva ao pedido de proposta ou ao WhatsApp. */
export function CtaFinal({
  titulo = "Vamos colocar a SST da sua empresa em dia?",
  texto = "Conte o que você precisa e receba uma proposta sob medida para a sua operação.",
  servico,
  mensagemWhats = "Olá, gostaria de receber uma proposta do Grupo Altamed.",
  pessoa = true,
}: {
  titulo?: string;
  texto?: string;
  servico?: string;
  mensagemWhats?: string;
  /** false nas páginas em que o profissional já aparece em ComoFunciona */
  pessoa?: boolean;
}) {
  return (
    <section className="cta-final section-reveal">
      <div className={`container cta-final-inner${pessoa ? "" : " sem-pessoa"}`}>
        <div>
          <h2>{titulo}</h2>
          <p>{texto}</p>
        </div>
        <div className="cta-final-acoes">
          <Link className="button" to="/contato" search={servico ? { servico } : {}}>
            <Mail size={18} aria-hidden="true" /> Pedir proposta <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <a className="cta-final-whats" href={linkWhatsapp(mensagemWhats)} target="_blank" rel="noreferrer">
            <MessageCircle size={18} aria-hidden="true" /> Chamar no WhatsApp
          </a>
        </div>
        {pessoa && <Foto foto={FOTOS.profissional} decorativa sizes="260px" className="cta-final-pessoa" />}
      </div>
    </section>
  );
}

/** Seção de contato: texto, WhatsApp de cada unidade e o formulário de proposta. */
export function ContatoSecao({
  mensagemInicial = "",
  servico,
  unidade,
}: {
  mensagemInicial?: string;
  servico?: string;
  unidade?: CidadeId;
}) {
  const { abrirPolitica } = useSite();
  const cidade = cidadePorId(unidade);
  return (
    <section className="contact-section section-reveal" id="contato">
      <div className="container contact-grid">
        <div className="contact-copy">
          <p className="eyebrow">
            <span /> Fale com a Altamed
          </p>
          <h2>{cidade ? `Peça a sua proposta em ${cidade.nome}.` : "Pronto para cuidar melhor do seu maior ativo?"}</h2>
          <p>
            Conte o que sua empresa precisa. Nossa equipe vai indicar a solução ideal em Saúde e Segurança do
            Trabalho.
          </p>
          {(!cidade || cidade.id === "blumenau") && <p>Em Blumenau: duas operações distintas no mesmo local.</p>}
          <div className="phone-list">
            {units.filter((u) => !cidade || u.pagina.endsWith(`/${cidade.id}`)).map((unit) => (
              <a
                key={unit.id}
                data-unidade={unit.pagina.replace("/unidades/", "")}
                href={linkWhatsapp(
                  `Olá, falo pelo site do Grupo Altamed (${unit.city} — ${unit.papel}). Gostaria de falar sobre os serviços de SST.`,
                  unit.tel.slice(1),
                )}
                target="_blank"
                rel="noreferrer"
              >
                <span>
                  <MessageCircle />
                </span>
                <div>
                  <small>
                    {unit.city}
                    {unit.city === "Blumenau" ? ` · ${unit.papel}` : ""}
                  </small>
                  <strong>{unit.display}</strong>
                </div>
              </a>
            ))}
          </div>
        </div>
        {/* Formulário: lead no OrkeSSTra + e-mail ao comercial como reserva (src/components/forms) */}
        <ContatoForm
          key={`${mensagemInicial}|${servico ?? ""}|${unidade ?? ""}`}
          aoAbrirPolitica={abrirPolitica}
          mensagemInicial={mensagemInicial}
          {...(servico ? { servico } : {})}
          {...(unidade ? { unidade } : {})}
        />
      </div>
    </section>
  );
}
