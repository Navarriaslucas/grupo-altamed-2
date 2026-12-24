/* =============================================================
 * Moldura de todas as páginas: cabeçalho com menu e "Área do cliente",
 * rodapé, políticas/cookies, botões flutuantes e a barra de ação do celular.
 * Também liga as animações de entrada (.section-reveal) em qualquer página.
 * ============================================================= */
import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import {
  ArrowRight,
  Briefcase,
  Building2,
  ChevronDown,
  Computer,
  ExternalLink,
  Handshake,
  Instagram,
  LogIn,
  Mail,
  Map,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  ShieldCheck,
  Sun,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { RESUMO } from "@/components/ServicosPainel";
import { LegalCenter, type LegalDoc } from "@/components/LegalCenter";
import { CIDADES, cidadePorId, unidadeDaCidade, whatsappDaCidade } from "@/lib/cidades";
import { ligarMedicao } from "@/lib/medicao";
import { alternarTema, useEscuro } from "@/lib/tema";
import { linkWhatsapp, serviceTabs, whatsappNumber } from "@/lib/site-conteudo";
import { ACESSOS_CLIENTE, INSTAGRAM_URL, SITE_URL, units, VAGAS_URL } from "@/lib/site-seo";
import { Logo } from "./Logo";

const SiteContext = createContext<{ abrirPolitica: () => void; paginaPronta: () => void }>({
  abrirPolitica: () => {},
  paginaPronta: () => {},
});
/** Abre a Política de Privacidade a partir de qualquer página (formulários). */
export const useSite = () => useContext(SiteContext);

/**
 * Toda página chama este hook: avisa que o conteúdo já está na tela para as
 * animações de entrada (.section-reveal) começarem. Mexer nas classes antes
 * disso faria o React reclamar de diferença entre servidor e navegador.
 */
export function usePaginaPronta() {
  const { paginaPronta } = useSite();
  useEffect(() => paginaPronta(), [paginaPronta]);
}

type ItemMenu = { rotulo: string; to: string; hash?: string; resumo?: string };
/** Menu: as entradas com `itens` abrem uma lista (no celular, a lista já aparece aberta). */
const NAV: readonly (ItemMenu | { rotulo: string; itens: readonly ItemMenu[] })[] = [
  {
    rotulo: "Serviços",
    itens: [
      ...serviceTabs.map((s) => ({ to: `/servicos/${s.id}`, rotulo: s.title, resumo: RESUMO[s.id]?.linha ?? "" })),
      { to: "/exame-admissional", rotulo: "Exame admissional", resumo: "Marque na unidade mais próxima" },
      { to: "/servicos", rotulo: "Todos os serviços", resumo: "Compare o que entregamos em cada área" },
    ],
  },
  {
    rotulo: "Unidades",
    itens: [
      ...CIDADES.map((c) => ({ to: `/unidades/${c.id}`, rotulo: c.nome, resumo: unidadeDaCidade(c).display })),
      { to: "/unidades", rotulo: "Todas as unidades", resumo: "Mapa e rede credenciada" },
    ],
  },
  { to: "/clientes", rotulo: "Clientes" },
  { to: "/sobre", rotulo: "O Grupo" },
  {
    rotulo: "Conteúdo",
    itens: [
      { to: "/calendario-sst", rotulo: "Calendário SST 2027" },
      { to: "/entenda-sst", rotulo: "Entenda SST" },
      { to: "/entenda-sst", hash: "perguntas", rotulo: "Perguntas frequentes" },
    ],
  },
  { to: "/contato", rotulo: "Contato" },
];

// Trabalhe Conosco: link da plataforma de vagas (VAGAS_URL); sem URL, vira botão com aviso (nunca href="#").
function TrabalheConosco({ className, size, onClick }: { className: string; size: number; onClick?: () => void }) {
  const conteudo = (
    <>
      <Briefcase size={size} /> Trabalhe Conosco
    </>
  );
  if (VAGAS_URL) {
    return (
      <a href={VAGAS_URL} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
        {conteudo}
      </a>
    );
  }
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        onClick?.();
        toast.info("Esta opção ainda não está disponível.", {
          description: "Em breve você poderá se candidatar às nossas vagas por aqui.",
        });
      }}
    >
      {conteudo}
    </button>
  );
}

/** Abre e fecha uma lista do menu: clique fora e Esc fecham. */
function useLista() {
  const [aberto, setAberto] = useState(false);
  const caixa = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!aberto) return;
    const fora = (e: PointerEvent) => {
      if (caixa.current && !caixa.current.contains(e.target as Node)) setAberto(false);
    };
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAberto(false);
      caixa.current?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", fora);
    document.addEventListener("keydown", tecla);
    return () => {
      document.removeEventListener("pointerdown", fora);
      document.removeEventListener("keydown", tecla);
    };
  }, [aberto]);
  return { aberto, setAberto, caixa };
}

/** Entrada do menu com lista (Serviços, Unidades, Conteúdo). */
function GrupoMenu({
  rotulo,
  itens,
  pathname,
  aoEscolher,
}: {
  rotulo: string;
  itens: readonly ItemMenu[];
  pathname: string;
  aoEscolher: () => void;
}) {
  const { aberto, setAberto, caixa } = useLista();
  const id = useId();
  const nestaPagina = itens.some((i) => i.to === pathname);
  return (
    <div className="nav-grupo" ref={caixa}>
      <button
        type="button"
        className={nestaPagina ? "is-active" : ""}
        aria-expanded={aberto}
        aria-controls={id}
        onClick={() => setAberto((v) => !v)}
      >
        {rotulo} <ChevronDown size={14} aria-hidden="true" />
      </button>
      <p className="nav-grupo-titulo">{rotulo}</p>
      <div
        id={id}
        className={`nav-grupo-lista${aberto ? " is-open" : ""}${itens.some((i) => i.resumo) ? " is-larga" : ""}`}
      >
        {itens.map((i) => (
          <Link
            key={i.rotulo}
            to={i.to}
            {...(i.hash ? { hash: i.hash } : {})}
            activeOptions={{ exact: true, includeHash: true }}
            activeProps={{ className: "is-active" }}
            onClick={() => {
              setAberto(false);
              aoEscolher();
            }}
          >
            <span>
              {i.rotulo}
              {i.resumo && <small>{i.resumo}</small>}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/** Sol e lua: troca entre o modo claro e o escuro. */
function BotaoTema() {
  const escuro = useEscuro();
  const rotulo = escuro ? "Usar o modo claro" : "Usar o modo escuro";
  return (
    <button type="button" className="botao-tema" onClick={alternarTema} aria-label={rotulo} title={rotulo}>
      {escuro ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
    </button>
  );
}

/** Botão "Área do cliente": abre os acessos ao SOC, ao OrkeSSTra e ao EAD. */
function AreaCliente({ aoEscolher }: { aoEscolher?: () => void }) {
  const { aberto, setAberto, caixa } = useLista();
  const id = useId();

  return (
    <div className="cliente-menu" ref={caixa}>
      <button
        type="button"
        className="cliente-botao"
        aria-expanded={aberto}
        aria-controls={id}
        onClick={() => setAberto((v) => !v)}
      >
        <LogIn size={16} aria-hidden="true" /> Área do cliente
        <ChevronDown size={15} aria-hidden="true" className={aberto ? "is-open" : ""} />
      </button>
      <div id={id} className="cliente-painel" hidden={!aberto}>
        <p>Já é cliente? Acesse os sistemas:</p>
        {ACESSOS_CLIENTE.map((a) => (
          <a
            key={a.nome}
            href={a.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              setAberto(false);
              aoEscolher?.();
            }}
          >
            <span>
              <strong>{a.nome}</strong>
              <small>{a.descricao}</small>
            </span>
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const pathname = useLocation({ select: (l) => l.pathname });
  const [menuOpen, setMenuOpen] = useState(false);
  const [rolou, setRolou] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDoc | null>(null);
  const [cookieBannerSignal, setCookieBannerSignal] = useState(0);
  const [floatRecolhido, setFloatRecolhido] = useState(false);
  const fecharMenu = () => setMenuOpen(false);

  useEffect(() => ligarMedicao(), []);

  // Troca de página fecha o menu do celular
  useEffect(() => setMenuOpen(false), [pathname]);

  // Fecha o menu do celular com Esc
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Cabeçalho encolhe depois que a página rola
  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 24);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  /**
   * Animações de entrada e botão do WhatsApp, para qualquer página:
   *  - .section-reveal ganha .is-visible quando entra na tela;
   *  - o WhatsApp flutuante se recolhe enquanto o formulário de contato ou a
   *    newsletter estão visíveis (ele cobria campos no celular).
   * Só começa depois que a página avisa que está pronta (usePaginaPronta); uma
   * página que esqueça o aviso é atendida 1,5 s depois. A partir daí o
   * MutationObserver encontra as seções das páginas abertas em seguida.
   */
  const iniciar = useRef<(() => void) | null>(null);
  const prontaAntes = useRef(false);
  const paginaPronta = useCallback(() => {
    if (iniciar.current) iniciar.current();
    else prontaAntes.current = true;
  }, []);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      iniciar.current = () =>
        document.querySelectorAll(".section-reveal").forEach((el) => el.classList.add("is-visible"));
      const espera = window.setTimeout(() => iniciar.current?.(), 1500);
      if (prontaAntes.current) iniciar.current();
      return () => window.clearTimeout(espera);
    }
    const revelar = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revelar.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -14% 0px" },
    );
    const visiveis = new Set<Element>();
    const recolher = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target)));
        visiveis.forEach((el) => {
          if (!el.isConnected) visiveis.delete(el);
        });
        setFloatRecolhido(visiveis.size > 0);
      },
      { threshold: 0.1 },
    );
    let quadro = 0;
    let observando = false;
    const procurar = () => {
      document.querySelectorAll(".section-reveal:not(.is-visible)").forEach((el) => revelar.observe(el));
      document.querySelectorAll("#contato, #newsletter, #interesse-franquia").forEach((el) => recolher.observe(el));
    };
    const mudancas = new MutationObserver(() => {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(procurar);
    });
    iniciar.current = () => {
      procurar();
      if (observando) return;
      observando = true;
      mudancas.observe(document.body, { childList: true, subtree: true });
    };
    const espera = window.setTimeout(() => iniciar.current?.(), 1500);
    if (prontaAntes.current) iniciar.current();
    return () => {
      iniciar.current = null;
      window.clearTimeout(espera);
      cancelAnimationFrame(quadro);
      mudancas.disconnect();
      revelar.disconnect();
      recolher.disconnect();
    };
  }, []);

  const naPaginaDeContato = pathname === "/contato" || pathname === "/seja-um-franqueado";
  // Na página de uma cidade, os botões de proposta e WhatsApp já vão para aquela unidade
  const cidade = cidadePorId(/^\/unidades\/([^/]+)/.exec(pathname)?.[1]);
  const whats = {
    href: cidade ? whatsappDaCidade(cidade) : linkWhatsapp("Olá, gostaria de falar com o Grupo Altamed."),
    ...(cidade ? { "data-unidade": cidade.id } : {}),
  };
  const buscaProposta = cidade ? { unidade: cidade.id } : {};

  const contexto = useMemo(() => ({ abrirPolitica: () => setLegalDoc("privacidade"), paginaPronta }), [paginaPronta]);

  return (
    <SiteContext.Provider value={contexto}>
      <div className="altamed-main">
        <a className="pular-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        {/* Barra de apoio (computador): o que não é venda sai do menu principal */}
        <div className="barra-apoio">
          <div className="container">
            <a href={linkWhatsapp("Olá, gostaria de falar com o Grupo Altamed.")} target="_blank" rel="noreferrer">
              <MessageCircle size={15} aria-hidden="true" /> (11) 98392-7335
            </a>
            <Link to="/unidades">
              <MapPin size={15} aria-hidden="true" /> Campinas, São Paulo, Valinhos e Blumenau
            </Link>
            <TrabalheConosco className="barra-apoio-vagas" size={15} />
            <AreaCliente />
          </div>
        </div>
        <header className={`site-header${rolou ? " is-scrolled" : ""}`}>
          <div className="container header-inner">
            <Logo light />
            <nav id="main-nav" className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Navegação principal">
              {NAV.map((item) =>
                "itens" in item ? (
                  <GrupoMenu
                    key={item.rotulo}
                    rotulo={item.rotulo}
                    itens={item.itens}
                    pathname={pathname}
                    aoEscolher={fecharMenu}
                  />
                ) : (
                  <Link
                    key={item.to}
                    to={item.to}
                    // No computador, "Pedir proposta" já leva à mesma página
                    {...(item.to === "/contato" ? { className: "nav-so-celular" } : {})}
                    activeProps={{ className: "is-active" }}
                    onClick={fecharMenu}
                  >
                    {item.rotulo}
                  </Link>
                ),
              )}
              <Link
                to="/seja-um-franqueado"
                className="nav-franquia"
                activeProps={{ className: "nav-franquia is-active" }}
                onClick={fecharMenu}
              >
                <Handshake size={17} aria-hidden="true" /> Seja um franqueado
              </Link>
              <div className="nav-so-celular">
                <AreaCliente aoEscolher={fecharMenu} />
              </div>
              <TrabalheConosco className="nav-work-link nav-so-celular" size={15} onClick={fecharMenu} />
            </nav>

            <div className="header-cta-wrapper">
              <Link className="button button-small header-cta" to="/contato" search={buscaProposta} onClick={fecharMenu}>
                Pedir proposta <ArrowRight size={16} />
              </Link>
            </div>
            <BotaoTema />
            <Button
              className="menu-button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
              aria-controls="main-nav"
            >
              {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </header>

        {/* A chave refaz a animação de entrada a cada troca de página */}
        <main id="conteudo" key={pathname} className="page-anim">
          {children}
        </main>

        <footer className="site-footer">
          <div className="container footer-content-wrap">
            <div className="footer-grid">
              <div>
                <div className="footer-logo-wrap">
                  <Logo light />
                </div>
                <p className="footer-desc">
                  Há mais de 22 anos oferecendo soluções completas em Medicina do Trabalho, Segurança e Gestão de SST
                  integrada ao eSocial em todo o Brasil.
                </p>
                <div className="footer-socials">
                  <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram">
                    <Instagram size={18} />
                  </a>
                  <a href={SITE_URL} target="_blank" rel="noreferrer" aria-label="Site">
                    <Computer size={18} />
                  </a>
                  <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer" aria-label="WhatsApp">
                    <MessageCircle size={18} />
                  </a>
                </div>
              </div>

              <div>
                <h4 className="footer-heading">
                  <Map size={16} color="var(--primary)" /> Mapa do Site
                </h4>
                <ul className="footer-links-list">
                  <li>
                    <Link to="/">Página Inicial</Link>
                  </li>
                  <li>
                    <Link to="/servicos">Soluções e Serviços em SST</Link>
                  </li>
                  <li>
                    <Link to="/clientes">Clientes e Setores</Link>
                  </li>
                  <li>
                    <Link to="/sobre">Sobre o Grupo Altamed</Link>
                  </li>
                  <li>
                    <Link to="/unidades">Unidades e Atuação Nacional</Link>
                  </li>
                  <li>
                    <Link to="/exame-admissional">Exame Admissional</Link>
                  </li>
                  <li>
                    <Link to="/calendario-sst">Calendário SST 2027</Link>
                  </li>
                  <li>
                    <Link to="/entenda-sst">Entenda SST</Link>
                  </li>
                  <li>
                    <Link to="/entenda-sst" hash="perguntas">
                      Perguntas Frequentes
                    </Link>
                  </li>
                  <li>
                    <Link to="/entenda-sst" hash="newsletter">
                      Newsletter Altamed Informa
                    </Link>
                  </li>
                  <li>
                    <TrabalheConosco className="work-with-us-footer-link" size={14} />
                  </li>
                  <li>
                    <Link to="/contato">Fale Conosco / Orçamento</Link>
                  </li>
                  <li>
                    <Link to="/seja-um-franqueado">Seja um franqueado</Link>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="footer-heading">
                  <ShieldCheck size={16} color="var(--primary)" /> Soluções Principais
                </h4>
                <ul className="footer-links-list">
                  {serviceTabs.map((s) => (
                    <li key={s.id}>
                      <Link to="/servicos/$servico" params={{ servico: s.id }}>
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <h4 className="footer-heading footer-heading-extra">
                  <LogIn size={16} color="var(--primary)" /> Área do cliente
                </h4>
                <ul className="footer-links-list">
                  {ACESSOS_CLIENTE.map((a) => (
                    <li key={a.nome}>
                      <a href={a.url} target="_blank" rel="noopener noreferrer" className="footer-ead-link">
                        Acessar {a.nome} ↗
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="footer-heading">
                  <Building2 size={16} color="var(--primary)" /> Nossas Unidades
                </h4>
                <p>Blumenau: duas operações distintas no mesmo local.</p>
                <div className="footer-units-list">
                  {units.map((unit) => (
                    <div key={unit.id}>
                      <strong>
                        <Link to="/unidades/$cidade" params={{ cidade: unit.pagina.replace("/unidades/", "") }}>
                          {unit.city} — {unit.uf}
                          {unit.city === "Blumenau" ? ` (${unit.papel})` : ""}
                        </Link>
                        :
                      </strong>{" "}
                      {unit.display}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="footer-bottom">
              <p>
                © {new Date().getFullYear()} Grupo Altamed — Medicina e Segurança do Trabalho. Todos os direitos
                reservados - Desenvolvido por <strong> Tavares & Navarrias LTDA</strong>.
              </p>
              <div className="footer-legal-links">
                <button type="button" onClick={() => setLegalDoc("privacidade")}>
                  Política de Privacidade
                </button>
                <button type="button" onClick={() => setLegalDoc("cookies")}>
                  Política de Cookies
                </button>
                <button type="button" onClick={() => setLegalDoc("termos")}>
                  Termos de Uso
                </button>
                <button type="button" onClick={() => setCookieBannerSignal((s) => s + 1)}>
                  Preferências de cookies
                </button>
              </div>
            </div>
          </div>
        </footer>

        <LegalCenter openDoc={legalDoc} onOpenDocChange={setLegalDoc} showBannerSignal={cookieBannerSignal} />
      </div>

      {/* Privacidade sempre à mão: reabre as preferências de cookies */}
      <button
        type="button"
        className="privacy-fab"
        onClick={() => setCookieBannerSignal((n) => n + 1)}
        aria-label="Privacidade e cookies"
      >
        <ShieldCheck size={18} aria-hidden="true" /> <span>Privacidade</span>
      </button>

      {/* WhatsApp flutuante (computador e tablet) */}
      <a
        {...whats}
        target="_blank"
        rel="noreferrer"
        className={`whatsapp-float${floatRecolhido ? " is-tucked" : ""}`}
        aria-label="Falar com o Grupo Altamed pelo WhatsApp"
      >
        <span className="whatsapp-float-label">Fale conosco</span>
        <MessageCircle size={30} />
      </a>

      {/* Barra de ação fixa no celular: proposta e WhatsApp sempre a um toque */}
      {!naPaginaDeContato && (
        <div className={`barra-acao${floatRecolhido ? " is-tucked" : ""}`}>
          <Link to="/contato" search={buscaProposta} className="barra-acao-proposta">
            <Mail size={18} aria-hidden="true" /> Pedir proposta
          </Link>
          <a
            {...whats}
            target="_blank"
            rel="noreferrer"
            className="barra-acao-whats"
          >
            <MessageCircle size={18} aria-hidden="true" /> WhatsApp
          </a>
        </div>
      )}
    </SiteContext.Provider>
  );
}
