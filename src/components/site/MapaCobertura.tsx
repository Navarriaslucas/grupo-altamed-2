/* =============================================================
 * Mapa de atuação nacional: mapa real do Brasil (27 estados) com as
 * regiões e a rede credenciada. Usado na página Unidades.
 * ============================================================= */
import { useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BRAZIL_VIEWBOX, brazilStates } from "@/lib/brazil-states";
import { operationalRegions, whatsappNumber, whatsappSul } from "@/lib/site-conteudo";

// SP tem unidades próprias; SC tem atendimento e tecnologia em Blumenau; os demais, rede credenciada
const atendimentoDoEstado = (uf: string) =>
  uf === "SP"
    ? "unidades próprias e rede credenciada"
    : uf === "SC"
      ? "Unidade de Atendimento e Base de Operações de Tecnologia em Blumenau, no mesmo local, e rede credenciada"
      : "atendimento por rede credenciada";

export function MapaCobertura() {
  const [selectedRegion, setSelectedRegion] = useState(operationalRegions[0]!); // região do mapa
  const [hoveredState, setHoveredState] = useState<string | null>(null); // estado sob o mouse
  const [selectedStateUf, setSelectedStateUf] = useState<string | null>(null); // estado clicado no mapa

  // Seleciona região + estado ao clicar (ou usar Enter/Espaço) em um estado do mapa
  const selectState = (state: (typeof brazilStates)[number]) => {
    setSelectedRegion(operationalRegions.find((r) => r.id === state.region) ?? operationalRegions[0]!);
    setSelectedStateUf(state.uf);
  };

  const selectedStateInfo = selectedStateUf ? brazilStates.find((s) => s.uf === selectedStateUf) ?? null : null;
  const hoveredInfo = hoveredState ? brazilStates.find((s) => s.uf === hoveredState) : null;
  const mapFootnote = hoveredInfo
    ? `${hoveredInfo.name} — ${atendimentoDoEstado(hoveredInfo.uf)}`
    : "27 estados atendidos · selecione uma região ou um estado";

  return (
      <section className="section section-reveal region-section" id="cobertura">
        <div className="container">
          <div className="section-heading centered">
            <p className="eyebrow">
              <span /> Atuação Nacional
            </p>
            <h2>Presença em todo o Brasil. Suporte onde sua empresa estiver.</h2>
            <p>
              Clique nas regiões do mapa interativo para conferir nossa estrutura de atendimento e rede credenciada.
            </p>
          </div>

          <div className="region-grid-wrapper">
            <div className="region-map-area">
              {/*
                Mapa real do Brasil com os 27 estados.
                - Todos os estados ficam preenchidos (atendemos o país inteiro).
                - Os estados da região selecionada ganham cor mais forte.
                - Passar o mouse mostra o nome do estado; clicar seleciona a região.
                - Os estados não entram na ordem de Tab (são 27 paradas); o teclado
                  usa os botões de região logo abaixo do mapa.
              */}
              <div className="svg-container">
                <svg
                  viewBox={BRAZIL_VIEWBOX}
                  xmlns="http://www.w3.org/2000/svg"
                  className="brazil-svg"
                  role="group"
                  aria-label="Mapa do Brasil: o Grupo Altamed atende todos os 27 estados"
                >
                  {brazilStates.map((state) => (
                    <path
                      key={state.uf}
                      d={state.d}
                      className={`map-path ${state.region === selectedRegion.id ? "is-active" : ""} ${
                        hoveredState === state.uf ? "is-hovered" : ""
                      } ${selectedStateUf === state.uf ? "is-selected" : ""}`}
                      tabIndex={-1}
                      role="button"
                      aria-label={`Selecionar ${state.name}`}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          selectState(state);
                        }
                      }}
                      onFocus={() => setHoveredState(state.uf)}
                      onBlur={() => setHoveredState(null)}
                      onMouseEnter={() => setHoveredState(state.uf)}
                      onMouseLeave={() => setHoveredState(null)}
                      onClick={() => selectState(state)}
                    >
                      <title>{state.name}</title>
                    </path>
                  ))}
                  {/* Siglas dos estados (decorativas, não capturam clique).
                      Ficam brancas sobre estados escuros (região ativa, hover ou selecionado). */}
                  {brazilStates.map((state) => {
                    const onDark =
                      state.region === selectedRegion.id || hoveredState === state.uf || selectedStateUf === state.uf;
                    return (
                      <text
                        key={`l-${state.uf}`}
                        x={state.cx}
                        y={state.cy}
                        className={`map-label ${onDark ? "on-dark" : ""}`}
                        aria-hidden="true"
                      >
                        {state.uf}
                      </text>
                    );
                  })}
                </svg>
                <p className="map-footnote" aria-live="polite">
                  {mapFootnote}
                </p>
              </div>
              <div className="region-buttons-wrap" aria-label="Selecionar região">
                {operationalRegions.map((reg) => (
                  <Button
                    type="button"
                    variant="outline"
                    key={reg.id}
                    onClick={() => {
                      setSelectedRegion(reg);
                      setSelectedStateUf(null);
                    }}
                    aria-pressed={selectedRegion.id === reg.id}
                    className={`region-pill-btn ${selectedRegion.id === reg.id ? "active" : ""}`}
                  >
                    {reg.short}
                  </Button>
                ))}
              </div>
            </div>

            <div className="region-details-card" aria-live="polite">
              <span className="region-status-badge">{selectedRegion.status}</span>
              {selectedStateInfo ? (
                <div className="state-head">
                  <img
                    key={selectedStateInfo.uf}
                    className="state-flag"
                    src={`https://raw.githubusercontent.com/bgeneto/bandeiras-br/master/imagens/${selectedStateInfo.uf}.png`}
                    alt={`Bandeira de ${selectedStateInfo.name}`}
                    loading="lazy"
                    decoding="async"
                    onError={(e) => (e.currentTarget.style.display = "none")}
                  />
                  <div>
                    <h3>
                      {selectedStateInfo.name} <small>({selectedStateInfo.uf})</small>
                    </h3>
                    <p className="region-state">
                      {selectedRegion.name} ·{" "}
                      {atendimentoDoEstado(selectedStateInfo.uf)}
                    </p>
                  </div>
                </div>
              ) : (
                <h3>{selectedRegion.name}</h3>
              )}
              <p className="region-desc">{selectedRegion.description}</p>
              <h4>
                <MapPin size={16} color="var(--primary)" /> Polos e Cidades de Destaque:
              </h4>
              <div className="region-highlights-wrap">
                {selectedRegion.highlights.map((h, i) => (
                  <span key={i} className="highlight-pill">
                    {h}
                  </span>
                ))}
              </div>
              <a
                href={`https://wa.me/${selectedStateUf === "SC" ? whatsappSul : whatsappNumber}?text=${encodeURIComponent(
                  selectedStateInfo
                    ? `Olá, gostaria de solicitar atendimento em ${selectedStateInfo.name} (${selectedStateInfo.uf}).`
                    : `Olá, gostaria de solicitar atendimento na ${selectedRegion.name}.`,
                )}`}
                target="_blank"
                rel="noreferrer"
                className="button region-cta"
              >
                {selectedStateInfo ? `Solicitar atendimento em ${selectedStateInfo.name}` : "Solicitar atendimento na região"} <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>
  );
}
