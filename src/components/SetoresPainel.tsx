/* =============================================================
 * Setores atendidos — grade de quadradinhos com ícone (esquerda) e painel
 * grande com o setor escolhido (direita), como no desenho aprovado.
 * Clicar, tocar ou usar as setas do teclado troca o setor. Sem troca automática.
 * ============================================================= */
import { useRef, useState, type ComponentType, type KeyboardEvent } from "react";
import { MessageCircle } from "lucide-react";

export type SetorItem = { icon: ComponentType<{ size?: number }>; label: string; description: string };

export function SetoresPainel({ setores, whatsapp }: { setores: readonly SetorItem[]; whatsapp: string }) {
  const [ativo, setAtivo] = useState(0);
  const grade = useRef<HTMLDivElement>(null);
  const atual = setores[ativo] ?? setores[0]!;
  const Icone = atual.icon;
  const colunas = 4;

  const teclar = (e: KeyboardEvent<HTMLDivElement>) => {
    const passo: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: colunas, ArrowUp: -colunas };
    let alvo = ativo;
    if (e.key in passo) alvo = Math.min(setores.length - 1, Math.max(0, ativo + passo[e.key]!));
    else if (e.key === "Home") alvo = 0;
    else if (e.key === "End") alvo = setores.length - 1;
    else return;
    e.preventDefault();
    setAtivo(alvo);
    grade.current?.querySelectorAll<HTMLButtonElement>("button")[alvo]?.focus();
  };

  return (
    <div className="setores-layout">
      <div className="setores-tiles" role="tablist" aria-label="Setores atendidos" aria-orientation="vertical" ref={grade} onKeyDown={teclar}>
        {setores.map((s, i) => {
          const I = s.icon;
          return (
            <button
              key={s.label}
              type="button"
              role="tab"
              id={`setor-tab-${i}`}
              aria-selected={i === ativo}
              aria-controls="setor-painel"
              tabIndex={i === ativo ? 0 : -1}
              className={`setor-tile${i === ativo ? " is-active" : ""}`}
              onClick={() => setAtivo(i)}
            >
              <I size={26} />
              <span>{s.label}</span>
            </button>
          );
        })}
      </div>

      <article className="setor-painel" id="setor-painel" role="tabpanel" aria-labelledby={`setor-tab-${ativo}`} key={ativo}>
        <header className="setor-painel-topo">
          <span className="setor-painel-icone"><Icone size={34} /></span>
          <h3>{atual.label}</h3>
        </header>
        <div className="setor-painel-corpo">
          <p className="setor-painel-kicker">Necessidades de SST do segmento</p>
          <p>{atual.description}</p>
        </div>
        <a
          className="setor-painel-cta"
          href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(`Olá, gostaria de uma proposta de SST para o setor de ${atual.label}.`)}`}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={22} /> Falar com especialista
        </a>
      </article>
    </div>
  );
}
