/* Palavra que troca sozinha dentro de uma frase (título de "Nossas soluções").
 * Sem JS ou com "reduzir movimento" fica a primeira palavra, parada. */
import { useEffect, useState } from "react";

export function TextoRotativo({ palavras, intervalo = 2600 }: { palavras: readonly string[]; intervalo?: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % palavras.length), intervalo);
    return () => window.clearInterval(t);
  }, [palavras.length, intervalo]);
  return (
    <span className="texto-rotativo">
      <span className="sr-only">{palavras[0]}</span>
      <span key={i} className="texto-rotativo-palavra" aria-hidden="true">
        {palavras[i]}
      </span>
    </span>
  );
}
