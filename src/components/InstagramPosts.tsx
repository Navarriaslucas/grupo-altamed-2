/* =============================================================
 * Posts do Instagram, em grade limpa.
 * Nada de terceiros na carga inicial: com "Aceitar todos" nos cookies (ou ao
 * clicar em "Carregar aqui") o Instagram é incorporado; sem isso cada espaço
 * é só um cartão simples com o link para a publicação.
 * ============================================================= */
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useConsentimento } from "@/lib/consentimento";

export function InstagramPosts({ ids }: { ids: readonly string[] }) {
  const [carregados, setCarregados] = useState<ReadonlySet<string>>(new Set());
  const liberado = useConsentimento() === "all";
  const carregar = (id: string) => setCarregados((atual) => new Set(atual).add(id));

  return (
    <div className="ig-grade">
      {ids.map((id, i) => (
        <figure key={id} className="ig-post">
          {liberado || carregados.has(id) ? (
            <iframe
              src={`https://www.instagram.com/p/${id}/embed`}
              title={`Publicação ${i + 1} do Grupo Altamed no Instagram`}
              loading="lazy"
              scrolling="no"
            />
          ) : (
            <figcaption className="ig-vazio">
              <span className="ig-numero">{String(i + 1).padStart(2, "0")}</span>
              <a
                href={`https://www.instagram.com/p/${id}/`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver a publicação ${i + 1} no Instagram (abre em nova aba)`}
              >
                Ver no Instagram <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <button type="button" onClick={() => carregar(id)}>
                Mostrar aqui
              </button>
              <small>Ao mostrar, o Instagram pode definir cookies.</small>
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}
