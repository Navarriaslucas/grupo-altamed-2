/* Índice lateral do início (só em telas largas): mostra em qual tela a pessoa está e leva às outras. */
import { useEffect, useState } from "react";

export type Tela = { id: string; rotulo: string };

export function IndiceTelas({ telas }: { telas: readonly Tela[] }) {
  const [atual, setAtual] = useState(telas[0]?.id);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    // Vale a tela que cruza o meio da janela
    const observador = new IntersectionObserver(
      (itens) => itens.forEach((i) => i.isIntersecting && setAtual(i.target.id)),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    telas.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) observador.observe(el);
    });
    return () => observador.disconnect();
  }, [telas]);

  return (
    <nav className="indice-telas" aria-label="Telas desta página">
      {telas.map((t) => (
        <a key={t.id} href={`#${t.id}`} aria-current={t.id === atual ? "true" : undefined}>
          <span>{t.rotulo}</span>
        </a>
      ))}
    </nav>
  );
}
