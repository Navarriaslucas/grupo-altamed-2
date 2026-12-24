/* =============================================================
 * Logotipos dos clientes: carrossel (início) e mural (/clientes).
 * O carrossel anda sozinho, mas para com o mouse em cima, com o foco do
 * teclado, com a aba escondida, com "reduzir movimento" e no botão de pausa.
 * ============================================================= */
import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { clientes, type Cliente } from "@/lib/clientes";

const INTERVALO_MS = 2800;

function LogoCliente({ cliente, adiar = true }: { cliente: Cliente; adiar?: boolean }) {
  return (
    <img
      src={cliente.logo}
      alt={cliente.nome}
      width={cliente.largura}
      height={Math.round(cliente.largura / cliente.proporcao)}
      loading={adiar ? "lazy" : "eager"}
      decoding="async"
      draggable={false}
    />
  );
}

export function ClientesCarrossel() {
  const [trilho, embla] = useEmblaCarousel({ loop: true, align: "start", duration: 38 });
  const [ligado, setLigado] = useState(true);
  const [emEspera, setEmEspera] = useState(false);

  // Quem pediu menos movimento no aparelho começa com o carrossel parado
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setLigado(false);
  }, []);

  useEffect(() => {
    if (!embla || !ligado || emEspera) return;
    const relogio = window.setInterval(() => {
      if (!document.hidden) embla.scrollNext();
    }, INTERVALO_MS);
    return () => window.clearInterval(relogio);
  }, [embla, ligado, emEspera]);

  return (
    <section
      className="clientes-faixa"
      aria-roledescription="carrossel"
      aria-labelledby="clientes-titulo"
    >
      <div className="container">
        <div className="clientes-topo">
          <h2 id="clientes-titulo">Empresas que confiam no Grupo Altamed</h2>
          <div className="clientes-controles">
            <Link className="text-link" to="/clientes">
              Ver clientes e setores <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => embla?.scrollPrev()}
              aria-label="Clientes anteriores"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setLigado((v) => !v)}
              aria-label={ligado ? "Pausar o carrossel" : "Retomar o carrossel"}
            >
              {ligado ? (
                <Pause size={16} aria-hidden="true" />
              ) : (
                <Play size={16} aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => embla?.scrollNext()}
              aria-label="Próximos clientes"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div
          className="clientes-janela"
          ref={trilho}
          onMouseEnter={() => setEmEspera(true)}
          onMouseLeave={() => setEmEspera(false)}
        >
          <ul className="clientes-trilho">
            {clientes.map((c) => (
              <li key={c.nome}>
                <LogoCliente cliente={c} adiar={false} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Todos os clientes de uma vez, com o segmento de cada um. */
export function ClientesMural() {
  return (
    <ul className="clientes-mural">
      {clientes.map((c) => (
        <li key={c.nome}>
          <div>
            <LogoCliente cliente={c} />
          </div>
          <strong>{c.nome}</strong>
          <span>{c.setor}</span>
        </li>
      ))}
    </ul>
  );
}
