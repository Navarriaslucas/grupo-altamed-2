/* =============================================================
 * Peças compartilhadas dos formulários do site (contato, newsletter
 * e "fale com um especialista"):
 * - useCampos: validação no 1º blur, erro some ao focar/digitar,
 *   envio valida tudo e leva o foco ao primeiro campo com erro.
 * - Campo / CaixaMarcacao: rótulo ligado (htmlFor/id), aria-invalid,
 *   aria-describedby apontando para dica e erro.
 * ============================================================= */
import { useCallback, useRef, useState, type ReactNode } from "react";
import type { Erros } from "@/lib/site-forms";

export function useCampos<T extends Record<string, unknown>>(
  inicial: T,
  validar: (v: T, envio: boolean) => Erros<Extract<keyof T, string>>,
  ordem: Extract<keyof T, string>[],
  idDe: (campo: Extract<keyof T, string>) => string,
) {
  type K = Extract<keyof T, string>;
  const [valores, setValores] = useState<T>(inicial);
  const [erros, setErros] = useState<Erros<K>>({});
  const atual = useRef(valores);
  atual.current = valores;

  const definir = useCallback(<C extends K>(campo: C, valor: T[C]) => {
    // Atualiza a referência na hora para que um blur logo em seguida valide o valor novo.
    const next = { ...atual.current, [campo]: valor };
    atual.current = next;
    setValores(next);
    // Erro some na primeira correção (não espera novo blur).
    setErros((prev) => {
      if (!prev[campo]) return prev;
      const { [campo]: _omit, ...resto } = prev;
      return resto as Erros<K>;
    });
  }, []);

  const aoSair = useCallback(
    (campo: K) => {
      const msg = validar(atual.current, false)[campo];
      setErros((prev) => (msg ? { ...prev, [campo]: msg } : prev));
    },
    [validar],
  );

  // Foco levado pelo próprio envio (primeiro erro) não apaga a mensagem:
  // o leitor de tela precisa anunciá-la junto com o campo.
  const focoDoEnvio = useRef<string | null>(null);

  const aoFocar = useCallback((campo: K) => {
    if (focoDoEnvio.current === campo) {
      focoDoEnvio.current = null;
      return;
    }
    setErros((prev) => {
      if (!prev[campo]) return prev;
      const { [campo]: _omit, ...resto } = prev;
      return resto as Erros<K>;
    });
  }, []);

  /** Valida tudo; se houver erro, foca o primeiro campo inválido e devolve false. */
  const validarEnvio = useCallback(() => {
    const e = validar(atual.current, true);
    setErros(e);
    const primeiro = ordem.find((k) => e[k]);
    if (primeiro) {
      const el = document.getElementById(idDe(primeiro));
      focoDoEnvio.current = document.activeElement === el ? null : primeiro;
      el?.focus({ preventScroll: true });
      el?.scrollIntoView({ block: "center", behavior: "smooth" });
      return false;
    }
    return true;
  }, [validar, ordem, idDe]);

  const reiniciar = useCallback((novos: T) => {
    atual.current = novos;
    setValores(novos);
    setErros({});
  }, []);

  return { valores, erros, definir, aoSair, aoFocar, validarEnvio, reiniciar };
}

/** Ids de acessibilidade de um campo. */
export function idsDoCampo(id: string, erro?: string, dica?: string) {
  const describedBy = [dica ? `${id}-dica` : null, erro ? `${id}-erro` : null]
    .filter(Boolean)
    .join(" ");
  return {
    "aria-invalid": erro ? (true as const) : undefined,
    "aria-describedby": describedBy || undefined,
  };
}

export function Campo({
  id,
  rotulo,
  opcional,
  dica,
  erro,
  children,
  className,
}: {
  id: string;
  rotulo: ReactNode;
  opcional?: boolean;
  dica?: ReactNode;
  erro?: string | undefined;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`sf-field ${erro ? "has-error" : ""} ${className ?? ""}`}>
      <label htmlFor={id}>
        {rotulo}
        {opcional && <span className="sf-optional"> (opcional)</span>}
      </label>
      {children}
      {dica && !erro && (
        <p id={`${id}-dica`} className="sf-hint">
          {dica}
        </p>
      )}
      {erro && (
        <p id={`${id}-erro`} className="sf-error">
          {erro}
        </p>
      )}
    </div>
  );
}

export function CaixaMarcacao({
  id,
  marcado,
  aoMudar,
  erro,
  children,
}: {
  id: string;
  marcado: boolean;
  aoMudar: (v: boolean) => void;
  erro?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div className={`sf-check ${erro ? "has-error" : ""}`}>
      <input
        id={id}
        type="checkbox"
        checked={marcado}
        onChange={(e) => aoMudar(e.target.checked)}
        {...idsDoCampo(id, erro)}
      />
      <label htmlFor={id}>{children}</label>
      {erro && (
        <p id={`${id}-erro`} className="sf-error">
          {erro}
        </p>
      )}
    </div>
  );
}

/** Campo-isca contra robôs: fora da tela, fora da ordem de tabulação e ignorado por leitores de tela. */
export function Honeypot({ valor, aoMudar }: { valor: string; aoMudar: (v: string) => void }) {
  return (
    <div className="sf-hp" aria-hidden="true">
      <label>
        Deixe este campo em branco
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={valor}
          onChange={(e) => aoMudar(e.target.value)}
        />
      </label>
    </div>
  );
}

/** Link para a Política de Privacidade (abre a janela do LegalCenter). */
export function LinkPolitica({
  aoAbrir,
  children = "Política de Privacidade",
}: {
  aoAbrir: () => void;
  children?: ReactNode;
}) {
  return (
    <button
      type="button"
      className="sf-link"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        aoAbrir();
      }}
    >
      {children}
    </button>
  );
}
